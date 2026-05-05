import { Injectable } from '@nestjs/common';
import { ArticleStatus, Role } from '@prisma/client';
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
} from '@/shared/constants/pagination.constant';
import { AuthenticatedUser } from '@/shared/types/authenticated-request.type';
import { PaginatedResponse } from '@/shared/types/paginated-response.type';
import {
  ArticleRepository,
  ArticleWithRelations,
} from '../repositories/article.repository';

export interface GetArticlesQuery {
  page?: number;
  limit?: number;
  status?: ArticleStatus;
}

@Injectable()
export class GetArticlesUseCase {
  constructor(private readonly articleRepository: ArticleRepository) {}

  async execute(
    query: GetArticlesQuery,
    viewer?: AuthenticatedUser | null,
  ): Promise<PaginatedResponse<ArticleWithRelations>> {
    const page = Number(query.page) || DEFAULT_PAGE;
    const limit = Math.min(
      Number(query.limit) || DEFAULT_PAGE_SIZE,
      MAX_PAGE_SIZE,
    );

    const where = this.buildVisibilityFilter(query.status, viewer);

    const { data, total } = await this.articleRepository.findAll(
      page,
      limit,
      where,
    );

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  private buildVisibilityFilter(
    requestedStatus: ArticleStatus | undefined,
    viewer?: AuthenticatedUser | null,
  ) {
    if (!viewer) {
      return { status: ArticleStatus.PUBLISHED };
    }

    if (viewer.role === Role.ADMIN) {
      return requestedStatus ? { status: requestedStatus } : {};
    }

    if (!requestedStatus) {
      return {
        OR: [{ status: ArticleStatus.PUBLISHED }, { authorId: viewer.id }],
      };
    }

    if (requestedStatus === ArticleStatus.PUBLISHED) {
      return { status: ArticleStatus.PUBLISHED };
    }

    return {
      authorId: viewer.id,
      status: requestedStatus,
    };
  }
}
