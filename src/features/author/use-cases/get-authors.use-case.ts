import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { AuthorService } from '../services/author.service';

@Injectable()
export class GetAuthorsUseCase {
  constructor(private readonly authorService: AuthorService) {}

  async execute(): Promise<User[]> {
    return this.authorService.findAll();
  }
}
