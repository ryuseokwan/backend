import { PrismaService } from '@/core/database/prisma.service';
import { Injectable } from '@nestjs/common';
import { Tag } from '@prisma/client';

@Injectable()
export class TagRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByIds(ids: string[]): Promise<Tag[]> {
    return this.prisma.tag.findMany({
      where: {
        id: { in: ids },
      },
    });
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    return this.prisma.tag.findUnique({ where: { slug } });
  }

  async create(name: string, slug: string): Promise<Tag> {
    return this.prisma.tag.create({
      data: { name, slug },
    });
  }

  async findAll(search?: string): Promise<Tag[]> {
    return this.prisma.tag.findMany({
      where: search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { slug: { contains: search, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { name: 'asc' },
    });
  }
}
