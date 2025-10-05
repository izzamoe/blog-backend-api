import { Router } from 'express';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/post.controller';
import {
  validateCreatePost,
  validateUpdatePost,
  validatePagination,
} from '../middlewares/validation.middleware';

const router = Router();

// GET /posts - Get all posts (with optional pagination)
router.get('/', validatePagination, getAllPosts);

// GET /posts/:id - Get a single post by ID
router.get('/:id', getPostById);

// POST /posts - Create a new post
router.post('/', validateCreatePost, createPost);

// PUT /posts/:id - Update a post by ID
router.put('/:id', validateUpdatePost, updatePost);

// DELETE /posts/:id - Delete a post by ID
router.delete('/:id', deletePost);

export default router;
