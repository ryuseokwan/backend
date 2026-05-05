import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { AuthorRepository } from '../repositories/author.repository';

@Injectable()
export class AuthorService {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async findById(id: string): Promise<User | null> {
    return this.authorRepository.findById(id);
  }

  async findAll(): Promise<User[]> {
    return this.authorRepository.findAll();
  }
}
