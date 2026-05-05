import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ArticleStatus } from '@prisma/client';
import { AuthenticatedUser } from '@/shared/types/authenticated-request.type';
import { ArticleRepository } from '../repositories/article.repository';

@Injectable()
export class DeleteArticleUseCase {
  constructor(private readonly articleRepository: ArticleRepository) {}

  async execute(id: string, actor: AuthenticatedUser): Promise<void> {
    const article = await this.articleRepository.findById(id);
    if (!article) {
      throw new NotFoundException(`Article with id ${id} not found`);
    }

    if (actor.role === 'ADMIN') {
      await this.articleRepository.delete(id);
      return;
    }

    if (article.authorId !== actor.id) {
      throw new ForbiddenException(
        'You are not allowed to delete this article',
      );
    }

    if (article.status === ArticleStatus.PUBLISHED) {
      throw new ForbiddenException(
        'Published articles can only be deleted by admin',
      );
    }

    await this.articleRepository.delete(id);
  }
}
