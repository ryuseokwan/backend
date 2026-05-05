import { Test, TestingModule } from '@nestjs/testing';
import { AuthorController } from './author.controller';
import { GetAuthorUseCase } from '../use-cases/get-author.use-case';
import { GetAuthorsUseCase } from '../use-cases/get-authors.use-case';

describe('AuthorController', () => {
  let controller: AuthorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthorController],
      providers: [
        { provide: GetAuthorsUseCase, useValue: {} },
        { provide: GetAuthorUseCase, useValue: {} },
      ],
    }).compile();

    controller = module.get<AuthorController>(AuthorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
