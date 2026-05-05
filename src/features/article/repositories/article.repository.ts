import { PrismaService } from '@/core/database/prisma.service';
import { Injectable } from '@nestjs/common';
import { ArticleStatus, Prisma } from '@prisma/client';

export interface PersistArticleData {
  title: string;
  excerpt?: string;
  content: string;
  categoryId: string;
  authorId: string;
  tagIds?: string[];
  thumbnailId?: string;
}

const articleDetailInclude = Prisma.validator<Prisma.ArticleInclude>()({
  author: true,
  category: true,
  tags: true,
  thumbnail: true,
});

export type ArticleWithRelations = Prisma.ArticleGetPayload<{
  include: typeof articleDetailInclude;
}>;

@Injectable()
export class ArticleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    data: PersistArticleData,
    slug: string,
  ): Promise<ArticleWithRelations> {
    return this.prisma.article.create({
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt,
        content: data.content,
        authorId: data.authorId,
        categoryId: data.categoryId,
        thumbnailId: data.thumbnailId,
        tags: data.tagIds
          ? {
              connect: data.tagIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: articleDetailInclude,
    });
  }

  async updateStatus(
    id: string,
    status: ArticleStatus,
    publishedAt: Date | null,
  ): Promise<ArticleWithRelations> {
    return this.prisma.article.update({
      where: { id },
      data: {
        status,
        publishedAt,
      },
      include: articleDetailInclude,
    });
  }

  async update(
    id: string,
    data: Partial<PersistArticleData>,
    slug?: string,
  ): Promise<ArticleWithRelations> {
    return this.prisma.article.update({
      where: { id },
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt,
        content: data.content,
        categoryId: data.categoryId,
        thumbnailId: data.thumbnailId,
        tags: data.tagIds
          ? {
              set: data.tagIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: articleDetailInclude,
    });
  }

  async findAll(
    page: number,
    limit: number,
    where: Prisma.ArticleWhereInput = {},
  ): Promise<{ data: ArticleWithRelations[]; total: number }> {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.article.findMany({
        where,
        skip,
        take: limit,
        include: articleDetailInclude,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.article.count({ where }),
    ]);

    return { data, total };
  }

  async findById(id: string): Promise<ArticleWithRelations | null> {
    return this.prisma.article.findUnique({
      where: { id },
      include: articleDetailInclude,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.article.delete({
      where: { id },
    });
  }
}
