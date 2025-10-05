#!/bin/bash

# Script to test all API endpoints using cURL

BASE_URL="http://localhost:3000"

echo "======================================"
echo "Blog Post API - cURL Test Suite"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Health Check
echo -e "${YELLOW}Test 1: Health Check${NC}"
curl -s -X GET "$BASE_URL/" | json_pp
echo -e "\n"

# Test 2: Create a new post
echo -e "${YELLOW}Test 2: Create a new post${NC}"
CREATE_RESPONSE=$(curl -s -X POST "$BASE_URL/posts" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Post from cURL",
    "content": "This is a test post created using cURL script"
  }')
echo "$CREATE_RESPONSE" | json_pp

# Extract post ID from response (requires jq)
if command -v jq &> /dev/null; then
  POST_ID=$(echo "$CREATE_RESPONSE" | jq -r '.data.id')
  echo -e "${GREEN}Created post with ID: $POST_ID${NC}"
else
  POST_ID=1
  echo -e "${YELLOW}jq not installed, using default ID: 1${NC}"
fi
echo -e "\n"

# Test 3: Get all posts
echo -e "${YELLOW}Test 3: Get all posts${NC}"
curl -s -X GET "$BASE_URL/posts" | json_pp
echo -e "\n"

# Test 4: Get posts with pagination
echo -e "${YELLOW}Test 4: Get posts with pagination (page=1, limit=5)${NC}"
curl -s -X GET "$BASE_URL/posts?page=1&limit=5" | json_pp
echo -e "\n"

# Test 5: Get post by ID
echo -e "${YELLOW}Test 5: Get post by ID ($POST_ID)${NC}"
curl -s -X GET "$BASE_URL/posts/$POST_ID" | json_pp
echo -e "\n"

# Test 6: Update post
echo -e "${YELLOW}Test 6: Update post ($POST_ID)${NC}"
curl -s -X PUT "$BASE_URL/posts/$POST_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Test Post",
    "content": "This post has been updated using cURL"
  }' | json_pp
echo -e "\n"

# Test 7: Update post (partial - title only)
echo -e "${YELLOW}Test 7: Update post - title only ($POST_ID)${NC}"
curl -s -X PUT "$BASE_URL/posts/$POST_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title Only"
  }' | json_pp
echo -e "\n"

# Test 8: Test validation error (empty title)
echo -e "${YELLOW}Test 8: Validation Error - Empty title${NC}"
curl -s -X POST "$BASE_URL/posts" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "",
    "content": "Content without title"
  }' | json_pp
echo -e "\n"

# Test 9: Test 404 error (non-existent post)
echo -e "${YELLOW}Test 9: 404 Error - Non-existent post${NC}"
curl -s -X GET "$BASE_URL/posts/99999" | json_pp
echo -e "\n"

# Test 10: Delete post
echo -e "${YELLOW}Test 10: Delete post ($POST_ID)${NC}"
curl -s -X DELETE "$BASE_URL/posts/$POST_ID" | json_pp
echo -e "\n"

# Test 11: Verify deletion
echo -e "${YELLOW}Test 11: Verify deletion (should return 404)${NC}"
curl -s -X GET "$BASE_URL/posts/$POST_ID" | json_pp
echo -e "\n"

echo -e "${GREEN}======================================"
echo "All tests completed!"
echo -e "======================================${NC}"
