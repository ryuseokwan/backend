import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ArticleStatus } from '@prisma/client';
import { AuthenticatedUser } from '@/shared/types/authenticated-request.type';
import {
  ArticleRepository,
  ArticleWithRelations,
} from '../repositories/article.repository';
import { ArticleService } from '../services/article.service';
import { PinoLogger } from 'nestjs-pino';

export interface UpdateArticleStatusData {
  id: string;
  status: ArticleStatus;
  actor: AuthenticatedUser;
}

@Injectable()
export class UpdateArticleStatusUseCase {
  constructor(
    private readonly articleRepository: ArticleRepository,
    private readonly articleService: ArticleService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(UpdateArticleStatusUseCase.name);
  }

  async execute(data: UpdateArticleStatusData): Promise<ArticleWithRelations> {
    const article = await this.articleRepository.findById(data.id);

    if (!article) {
      throw new NotFoundException(`Article with id ${data.id} not found`);
    }

    if (data.actor.role !== 'ADMIN') {
      if (article.authorId !== data.actor.id) {
        throw new ForbiddenException(
          'You are not allowed to update this article status',
        );
      }

      const isAuthorTransition =
        (article.status === ArticleStatus.DRAFT &&
          data.status === ArticleStatus.REVIEW) ||
        (article.status === ArticleStatus.REVIEW &&
          data.status === ArticleStatus.DRAFT);

      if (!isAuthorTransition) {
        throw new ForbiddenException(
          'Authors can only submit draft to review or return review to draft',
        );
      }
    }

    this.articleService.assertValidStatusTransition(
      article.status,
      data.status,
    );

    const publishedAt = this.articleService.resolvePublishedAt(
      article.status,
      data.status,
      article.publishedAt,
    );

    const updatedArticle = await this.articleRepository.updateStatus(
      data.id,
      data.status,
      publishedAt,
    );

    this.logger.info(
      {
        articleId: updatedArticle.id,
        actorId: data.actor.id,
        actorRole: data.actor.role,
        previousStatus: article.status,
        currentStatus: updatedArticle.status,
      },
      'Article status updated successfully',
    );

    return updatedArticle;
  }
}
