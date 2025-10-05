import { Request, Response, NextFunction } from 'express';
import postRepository from '../repositories/post.repository';
import { AppError } from '../middlewares/error.middleware';
import { CreatePostDTO, UpdatePostDTO } from '../models/post.model';

export const getAllPosts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit } = req.query;

    if (page && limit) {
      const paginationParams = {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
      };
      const result = await postRepository.findAll(paginationParams);
      res.status(200).json({
        status: 'success',
        ...result,
      });
    } else {
      const posts = await postRepository.findAll();
      res.status(200).json({
        status: 'success',
        data: posts,
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const postId = parseInt(id);

    if (isNaN(postId)) {
      throw new AppError('Invalid post ID', 400);
    }

    const post = await postRepository.findById(postId);

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    res.status(200).json({
      status: 'success',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const postData: CreatePostDTO = {
      title: req.body.title.trim(),
      content: req.body.content.trim(),
    };

    const newPost = await postRepository.create(postData);

    res.status(201).json({
      status: 'success',
      data: newPost,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const postId = parseInt(id);

    if (isNaN(postId)) {
      throw new AppError('Invalid post ID', 400);
    }

    const exists = await postRepository.exists(postId);
    if (!exists) {
      throw new AppError('Post not found', 404);
    }

    const updateData: UpdatePostDTO = {};
    if (req.body.title) {
      updateData.title = req.body.title.trim();
    }
    if (req.body.content) {
      updateData.content = req.body.content.trim();
    }

    const updatedPost = await postRepository.update(postId, updateData);

    res.status(200).json({
      status: 'success',
      data: updatedPost,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const postId = parseInt(id);

    if (isNaN(postId)) {
      throw new AppError('Invalid post ID', 400);
    }

    const exists = await postRepository.exists(postId);
    if (!exists) {
      throw new AppError('Post not found', 404);
    }

    await postRepository.delete(postId);

    res.status(200).json({
      status: 'success',
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
