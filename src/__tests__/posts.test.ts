import request from 'supertest';
import app from '../index';
import db from '../database/connection';

describe('Blog Post API Tests', () => {
  // Setup: Run migrations before all tests
  beforeAll(async () => {
    await db.migrate.latest();
  });

  // Cleanup: Clear database after each test
  afterEach(async () => {
    await db('posts').del();
  });

  // Teardown: Close database connection after all tests
  afterAll(async () => {
    await db.destroy();
  });

  describe('GET /', () => {
    it('should return API health check', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'success');
      expect(response.body).toHaveProperty('message');
    });
  });

  describe('POST /posts', () => {
    it('should create a new post with valid data', async () => {
      const newPost = {
        title: 'Test Post',
        content: 'This is a test post content',
      };

      const response = await request(app)
        .post('/posts')
        .send(newPost);

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(newPost.title);
      expect(response.body.data.content).toBe(newPost.content);
      expect(response.body.data).toHaveProperty('created_at');
      expect(response.body.data).toHaveProperty('updated_at');
    });

    it('should return 400 when title is missing', async () => {
      const newPost = {
        content: 'This is a test post content',
      };

      const response = await request(app)
        .post('/posts')
        .send(newPost);

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Title is required');
    });

    it('should return 400 when content is missing', async () => {
      const newPost = {
        title: 'Test Post',
      };

      const response = await request(app)
        .post('/posts')
        .send(newPost);

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Content is required');
    });

    it('should return 400 when title is empty string', async () => {
      const newPost = {
        title: '   ',
        content: 'This is a test post content',
      };

      const response = await request(app)
        .post('/posts')
        .send(newPost);

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
    });

    it('should return 400 when title exceeds 255 characters', async () => {
      const newPost = {
        title: 'a'.repeat(256),
        content: 'This is a test post content',
      };

      const response = await request(app)
        .post('/posts')
        .send(newPost);

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('255 characters');
    });
  });

  describe('GET /posts', () => {
    beforeEach(async () => {
      // Create test posts
      await db('posts').insert([
        { title: 'Post 1', content: 'Content 1' },
        { title: 'Post 2', content: 'Content 2' },
        { title: 'Post 3', content: 'Content 3' },
      ]);
    });

    it('should return all posts', async () => {
      const response = await request(app).get('/posts');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBe(3);
    });

    it('should return paginated posts', async () => {
      const response = await request(app)
        .get('/posts')
        .query({ page: 1, limit: 2 });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBe(2);
      expect(response.body.pagination).toBeDefined();
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(2);
      expect(response.body.pagination.total).toBe(3);
      expect(response.body.pagination.totalPages).toBe(2);
    });

    it('should return 400 for invalid page parameter', async () => {
      const response = await request(app)
        .get('/posts')
        .query({ page: -1, limit: 10 });

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
    });

    it('should return 400 for invalid limit parameter', async () => {
      const response = await request(app)
        .get('/posts')
        .query({ page: 1, limit: 101 });

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
    });
  });

  describe('GET /posts/:id', () => {
    let postId: number;

    beforeEach(async () => {
      const [post] = await db('posts')
        .insert({ title: 'Test Post', content: 'Test Content' })
        .returning('*');
      postId = post.id;
    });

    it('should return a post by ID', async () => {
      const response = await request(app).get(`/posts/${postId}`);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', postId);
      expect(response.body.data.title).toBe('Test Post');
      expect(response.body.data.content).toBe('Test Content');
    });

    it('should return 404 for non-existent post', async () => {
      const response = await request(app).get('/posts/99999');

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });

    it('should return 400 for invalid post ID', async () => {
      const response = await request(app).get('/posts/invalid');

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Invalid post ID');
    });
  });

  describe('PUT /posts/:id', () => {
    let postId: number;

    beforeEach(async () => {
      const [post] = await db('posts')
        .insert({ title: 'Original Title', content: 'Original Content' })
        .returning('*');
      postId = post.id;
    });

    it('should update a post with valid data', async () => {
      const updateData = {
        title: 'Updated Title',
        content: 'Updated Content',
      };

      const response = await request(app)
        .put(`/posts/${postId}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.content).toBe(updateData.content);
    });

    it('should update only title', async () => {
      const updateData = {
        title: 'Updated Title Only',
      };

      const response = await request(app)
        .put(`/posts/${postId}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.content).toBe('Original Content');
    });

    it('should update only content', async () => {
      const updateData = {
        content: 'Updated Content Only',
      };

      const response = await request(app)
        .put(`/posts/${postId}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.data.title).toBe('Original Title');
      expect(response.body.data.content).toBe(updateData.content);
    });

    it('should return 404 for non-existent post', async () => {
      const updateData = {
        title: 'Updated Title',
      };

      const response = await request(app)
        .put('/posts/99999')
        .send(updateData);

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
    });

    it('should return 400 when no fields provided', async () => {
      const response = await request(app)
        .put(`/posts/${postId}`)
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('At least one field');
    });

    it('should return 400 for empty title', async () => {
      const updateData = {
        title: '   ',
      };

      const response = await request(app)
        .put(`/posts/${postId}`)
        .send(updateData);

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
    });
  });

  describe('DELETE /posts/:id', () => {
    let postId: number;

    beforeEach(async () => {
      const [post] = await db('posts')
        .insert({ title: 'Post to Delete', content: 'Content to Delete' })
        .returning('*');
      postId = post.id;
    });

    it('should delete a post', async () => {
      const response = await request(app).delete(`/posts/${postId}`);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.message).toContain('deleted successfully');

      // Verify post is deleted
      const deletedPost = await db('posts').where({ id: postId }).first();
      expect(deletedPost).toBeUndefined();
    });

    it('should return 404 for non-existent post', async () => {
      const response = await request(app).delete('/posts/99999');

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });

    it('should return 400 for invalid post ID', async () => {
      const response = await request(app).delete('/posts/invalid');

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('Invalid post ID');
    });
  });

  describe('Error handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app).get('/non-existent-route');

      expect(response.status).toBe(404);
      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });
});
