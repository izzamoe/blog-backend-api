import { Request, Response, NextFunction } from 'express';
import { AppError } from './error.middleware';

export const validateCreatePost = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const { title, content } = req.body;

  const errors: string[] = [];

  if (!title || typeof title !== 'string' || title.trim() === '') {
    errors.push('Title is required and must be a non-empty string');
  }

  if (title && title.length > 255) {
    errors.push('Title must not exceed 255 characters');
  }

  if (!content || typeof content !== 'string' || content.trim() === '') {
    errors.push('Content is required and must be a non-empty string');
  }

  if (errors.length > 0) {
    throw new AppError(errors.join(', '), 400);
  }

  next();
};

export const validateUpdatePost = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const { title, content } = req.body;

  const errors: string[] = [];

  // At least one field must be provided
  if (!title && !content) {
    throw new AppError('At least one field (title or content) must be provided', 400);
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      errors.push('Title must be a non-empty string');
    }
    if (title && title.length > 255) {
      errors.push('Title must not exceed 255 characters');
    }
  }

  if (content !== undefined) {
    if (typeof content !== 'string' || content.trim() === '') {
      errors.push('Content must be a non-empty string');
    }
  }

  if (errors.length > 0) {
    throw new AppError(errors.join(', '), 400);
  }

  next();
};

export const validatePagination = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const { page, limit } = req.query;

  if (page) {
    const pageNum = parseInt(page as string);
    if (isNaN(pageNum) || pageNum < 1) {
      throw new AppError('Page must be a positive integer', 400);
    }
  }

  if (limit) {
    const limitNum = parseInt(limit as string);
    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
      throw new AppError('Limit must be a positive integer between 1 and 100', 400);
    }
  }

  next();
};
