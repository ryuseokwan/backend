import { PrismaService } from '@/core/database/prisma.service';
import { Injectable } from '@nestjs/common';
import { Media } from '@prisma/client';

export interface CreateMediaData {
  filename: string;
  url: string;
  mimeType: string;
  size: number;
}

@Injectable()
export class MediaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateMediaData): Promise<Media> {
    return this.prisma.media.create({
      data,
    });
  }

  async findById(id: string): Promise<Media | null> {
    return this.prisma.media.findUnique({ where: { id } });
  }
}
