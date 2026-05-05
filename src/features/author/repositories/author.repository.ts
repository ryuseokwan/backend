import { PrismaService } from '@/core/database/prisma.service';
import { Injectable } from '@nestjs/common';
import { Role, User } from '@prisma/client';

@Injectable()
export class AuthorRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: {
        id,
        role: { in: [Role.AUTHOR, Role.ADMIN] },
      },
    });
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany({
      where: {
        role: { in: [Role.AUTHOR, Role.ADMIN] },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
