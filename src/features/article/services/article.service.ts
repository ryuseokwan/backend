import { BadRequestException, Injectable } from '@nestjs/common';
import { ArticleStatus } from '@prisma/client';
import { slugify } from '@/shared/utils/slugify.util';

@Injectable()
export class ArticleService {
  private readonly allowedTransitions: Record<ArticleStatus, ArticleStatus[]> =
    {
      [ArticleStatus.DRAFT]: [ArticleStatus.REVIEW, ArticleStatus.ARCHIVED],
      [ArticleStatus.REVIEW]: [
        ArticleStatus.DRAFT,
        ArticleStatus.PUBLISHED,
        ArticleStatus.ARCHIVED,
      ],
      [ArticleStatus.PUBLISHED]: [ArticleStatus.ARCHIVED],
      [ArticleStatus.ARCHIVED]: [],
    };

  generateSlug(title: string): string {
    return `${slugify(title)}-${Date.now()}`;
  }

  assertValidStatusTransition(
    currentStatus: ArticleStatus,
    nextStatus: ArticleStatus,
  ): void {
    if (currentStatus === nextStatus) {
      return;
    }

    if (!this.allowedTransitions[currentStatus].includes(nextStatus)) {
      throw new BadRequestException(
        `Invalid status transition from ${currentStatus} to ${nextStatus}`,
      );
    }
  }

  resolvePublishedAt(
    currentStatus: ArticleStatus,
    nextStatus: ArticleStatus,
    currentPublishedAt: Date | null,
  ): Date | null {
    if (nextStatus === ArticleStatus.PUBLISHED) {
      return currentPublishedAt ?? new Date();
    }

    if (currentStatus === ArticleStatus.PUBLISHED) {
      return null;
    }

    return currentPublishedAt;
  }
}
