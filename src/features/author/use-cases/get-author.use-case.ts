import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '@prisma/client';
import { AuthorService } from '../services/author.service';

@Injectable()
export class GetAuthorUseCase {
  constructor(private readonly authorService: AuthorService) {}

  async execute(id: string): Promise<User> {
    const author = await this.authorService.findById(id);
    if (!author) {
      throw new NotFoundException(`Author with id ${id} not found`);
    }

    return author;
  }
}
