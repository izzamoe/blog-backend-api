# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Production stage
FROM node:18-alpine

# Install postgresql-client for wait script
RUN apk add --no-cache postgresql-client

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy built files from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/knexfile.js ./knexfile.js

# Copy only compiled JS migrations (not .d.ts files)
RUN mkdir -p ./src/database/migrations
COPY --from=builder /app/dist/database/migrations/*.js ./src/database/migrations/

# Copy wait script
COPY wait-for-postgres.sh ./
RUN chmod +x wait-for-postgres.sh

# Expose port
EXPOSE 3000

# Start the application
CMD ["node", "dist/index.js"]
