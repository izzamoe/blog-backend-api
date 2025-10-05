import db from '../database/connection';
import { Post, CreatePostDTO, UpdatePostDTO, PaginationParams, PaginatedResponse } from '../models/post.model';

class PostRepository {
  private tableName = 'posts';

  async findAll(params?: PaginationParams): Promise<Post[] | PaginatedResponse<Post>> {
    if (params) {
      const { page, limit } = params;
      const offset = (page - 1) * limit;

      // Get total count
      const [{ count }] = await db(this.tableName).count('* as count');
      const total = parseInt(count as string);

      // Get paginated data
      const data = await db(this.tableName)
        .select('*')
        .orderBy('created_at', 'desc')
        .limit(limit)
        .offset(offset);

      return {
        data,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      };
    }

    return db(this.tableName).select('*').orderBy('created_at', 'desc');
  }

  async findById(id: number): Promise<Post | undefined> {
    return db(this.tableName).where({ id }).first();
  }

  async create(postData: CreatePostDTO): Promise<Post> {
    const [post] = await db(this.tableName).insert(postData).returning('*');
    return post;
  }

  async update(id: number, postData: UpdatePostDTO): Promise<Post | undefined> {
    // Update the updated_at timestamp
    const updateData = {
      ...postData,
      updated_at: db.fn.now(),
    };

    const [post] = await db(this.tableName)
      .where({ id })
      .update(updateData)
      .returning('*');

    return post;
  }

  async delete(id: number): Promise<boolean> {
    const deletedCount = await db(this.tableName).where({ id }).delete();
    return deletedCount > 0;
  }

  async exists(id: number): Promise<boolean> {
    const post = await db(this.tableName).where({ id }).first();
    return !!post;
  }
}

export default new PostRepository();
