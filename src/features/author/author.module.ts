import { Module } from '@nestjs/common';
import { AuthorController } from './controllers/author.controller';
import { AuthorRepository } from './repositories/author.repository';
import { AuthorService } from './services/author.service';
import { GetAuthorUseCase } from './use-cases/get-author.use-case';
import { GetAuthorsUseCase } from './use-cases/get-authors.use-case';

@Module({
  controllers: [AuthorController],
  providers: [
    AuthorService,
    AuthorRepository,
    GetAuthorUseCase,
    GetAuthorsUseCase,
  ],
  exports: [AuthorService],
})
export class AuthorModule {}
