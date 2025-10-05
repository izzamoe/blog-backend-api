# Blog Post RESTful API

API RESTful lengkap untuk mengelola blog posts, dibangun dengan TypeScript, Express.js, dan PostgreSQL. Project ini sudah termasuk unit tests yang komprehensif, Docker support, dan mengikuti best practices RESTful.

## 🚀 Fitur Utama

- ✅ Full CRUD operations untuk blog posts
- ✅ Input validation dan error handling
- ✅ Pagination support
- ✅ TypeScript untuk type safety
- ✅ PostgreSQL database dengan Knex.js ORM
- ✅ Unit tests komprehensif (23 tests, 94% coverage)
- ✅ Docker containerization
- ✅ Environment-based configuration

## 📋 Requirements

Sebelum menjalankan aplikasi ini, pastikan kamu sudah install:

- **Node.js** (v18 atau lebih tinggi)
- **PostgreSQL** (v15 atau lebih tinggi) - *Optional jika pakai Docker*
- **npm** atau **yarn**
- **Docker** dan **Docker Compose** - *Optional tapi recommended*

## 🚀 Quick Start

**Cara tercepat untuk menjalankan aplikasi ini:**

```bash
# Clone repository
git clone git@github.com:izzamoe/blog-backend-api.git
cd blog-backend-api

# Jalankan dengan Docker (paling mudah)
docker compose up --build

# API akan berjalan di http://localhost:3000
```

Lihat [QUICKSTART.md](QUICKSTART.md) untuk panduan lengkap dan opsi setup lainnya.

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Health check |
| GET | `/posts` | Get semua posts (support pagination) |
| GET | `/posts/:id` | Get post by ID |
| POST | `/posts` | Create post baru |
| PUT | `/posts/:id` | Update post |
| DELETE | `/posts/:id` | Delete post |

### Contoh Request

#### 1. Health Check
```bash
curl http://localhost:3000/
```

#### 2. Get All Posts
```bash
# Tanpa pagination
curl http://localhost:3000/posts

# Dengan pagination
curl "http://localhost:3000/posts?page=1&limit=10"
```

#### 3. Create Post
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Judul Post Saya",
    "content": "Ini adalah konten dari post saya"
  }'
```

#### 4. Update Post
```bash
curl -X PUT http://localhost:3000/posts/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Judul Diupdate",
    "content": "Konten diupdate"
  }'
```

#### 5. Delete Post
```bash
curl -X DELETE http://localhost:3000/posts/1
```

### Response Format

#### Success Response
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "Judul Post",
    "content": "Konten post",
    "created_at": "2023-10-05T12:00:00.000Z",
    "updated_at": "2023-10-05T12:00:00.000Z"
  }
}
```

#### Error Response
```json
{
  "status": "error",
  "message": "Post not found"
}
```

#### Pagination Response
```json
{
  "status": "success",
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

### Validation Rules

#### Create Post (POST /posts)
- `title`: Required, string, max 255 karakter, tidak boleh kosong
- `content`: Required, string, tidak boleh kosong

#### Update Post (PUT /posts/:id)
- Minimal satu field harus diisi (`title` atau `content`)
- `title`: String, max 255 karakter, tidak boleh kosong (jika diisi)
- `content`: String, tidak boleh kosong (jika diisi)

### HTTP Status Codes

- `200 OK` - Request berhasil
- `201 Created` - Post berhasil dibuat
- `400 Bad Request` - Validation error atau invalid input
- `404 Not Found` - Post tidak ditemukan
- `500 Internal Server Error` - Server error

## 🗄️ Database Schema

### Tabel `posts`

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO INCREMENT |
| title | VARCHAR(255) | NOT NULL |
| content | TEXT | NOT NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

## 🧪 Testing

Project ini sudah dilengkapi dengan 23 unit tests dengan coverage 94%.

```bash
# Install dependencies dulu
npm install

# Run all tests
npm test

# Run tests dalam watch mode
npm run test:watch
```

**Test Coverage:**
- ✅ 23 tests passing
- ✅ 94.17% code coverage
- ✅ Semua CRUD operations tested
- ✅ Semua validation scenarios tested
- ✅ Semua error scenarios tested

## 📁 Project Structure

```
ts-intern/
├── src/
│   ├── __tests__/           # Test files
│   ├── controllers/         # Request handlers
│   ├── database/            # Database config & migrations
│   ├── middlewares/         # Express middlewares
│   ├── models/              # TypeScript interfaces
│   ├── repositories/        # Database operations
│   ├── routes/              # API routes
│   └── index.ts             # Main application
├── .env                     # Environment variables
├── .env.example             # Environment template
├── Dockerfile               # Docker configuration
├── docker compose.yml       # Docker Compose config
├── knexfile.js              # Database config
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build TypeScript ke JavaScript
npm start            # Start production server
npm test             # Run tests dengan coverage
npm run test:watch   # Run tests dalam watch mode
npm run migrate:latest   # Run database migrations
npm run migrate:rollback # Rollback migrations
```

## 🐳 Docker Commands

```bash
# Start aplikasi dengan Docker
docker compose up --build

# Start di background
docker compose up -d

# Stop containers
docker compose down

# Lihat logs
docker compose logs -f

# Restart dengan database bersih
docker compose down -v && docker compose up --build
```

## 🔐 Environment Variables

File `.env` sudah include dengan default values. Kamu bisa customize sesuai kebutuhan:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=blog_db
DB_NAME_TEST=blog_db_test

# Server
PORT=3000
NODE_ENV=development
```

## 📦 Tech Stack

- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **Knex.js** - SQL query builder & migrations
- **Jest** - Testing framework
- **Supertest** - HTTP testing
- **Docker** - Containerization
- **dotenv** - Environment management

## 📮 Postman Collection

File Postman collection sudah tersedia di root project: **[postman_collection.json](./postman_collection.json)**

**Cara menggunakan:**
1. Buka Postman
2. Klik **Import** di pojok kiri atas
3. Drag & drop file `postman_collection.json` atau browse ke file tersebut
4. Collection akan otomatis ter-import dengan semua endpoint dan example request

Collection ini sudah include:
- ✅ Semua 6 endpoints (Health check, CRUD operations)
- ✅ Example request body untuk POST dan PUT
- ✅ Pagination examples
- ✅ Pre-configured headers

## 🐛 Troubleshooting

### Port Sudah Digunakan
Edit file `.env` dan ganti PORT:
```env
PORT=3001
```

### Database Connection Error
Pastikan:
1. PostgreSQL sudah running
2. Credentials di `.env` sudah benar
3. Database sudah dibuat

### Migration Error
```bash
npm run migrate:rollback
npm run migrate:latest
```

## 📖 Dokumentasi Lengkap

- **[QUICKSTART.md](QUICKSTART.md)** - Panduan cepat setup & menjalankan aplikasi
- **[postman_collection.json](postman_collection.json)** - Postman collection untuk testing
- **[test-api.sh](test-api.sh)** - Script bash untuk testing semua endpoints

## 🎯 Fitur Bonus yang Sudah Diimplementasi

- ✅ **Pagination** - Support query params `page` dan `limit`
- ✅ **TypeScript** - Full TypeScript implementation
- ✅ **Docker** - Complete containerization
- ✅ **Unit Tests** - 23 comprehensive tests dengan 94% coverage

## 📝 License

ISC

## 🤝 Contributing

Contributions, issues, dan feature requests are welcome!

---

**Dibuat dengan ❤️ menggunakan TypeScript, Express, PostgreSQL, dan Docker**
