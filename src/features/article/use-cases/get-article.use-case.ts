import { Injectable, NotFoundException } from '@nestjs/common';
import { ArticleStatus } from '@prisma/client';
import { AuthenticatedUser } from '@/shared/types/authenticated-request.type';
import { ArticleRepository } from '../repositories/article.repository';
import { ArticleWithRelations } from '../repositories/article.repository';

@Injectable()
export class GetArticleUseCase {
  constructor(private readonly articleRepository: ArticleRepository) {}

  async execute(
    id: string,
    viewer?: AuthenticatedUser | null,
  ): Promise<ArticleWithRelations> {
    const article = await this.articleRepository.findById(id);
    if (!article) {
      throw new NotFoundException(`Article with id ${id} not found`);
    }

    if (article.status === ArticleStatus.PUBLISHED) {
      return article;
    }

    if (viewer?.role === 'ADMIN' || viewer?.id === article.authorId) {
      return article;
    }

    throw new NotFoundException(`Article with id ${id} not found`);
  }
}
