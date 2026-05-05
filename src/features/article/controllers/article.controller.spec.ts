import { Test, TestingModule } from '@nestjs/testing';
import { ArticleController } from './article.controller';
import { CreateArticleUseCase } from '../use-cases/create-article.use-case';
import { DeleteArticleUseCase } from '../use-cases/delete-article.use-case';
import { GetArticleUseCase } from '../use-cases/get-article.use-case';
import { GetArticlesUseCase } from '../use-cases/get-articles.use-case';
import { UpdateArticleStatusUseCase } from '../use-cases/update-article-status.use-case';
import { UpdateArticleUseCase } from '../use-cases/update-article.use-case';

describe('ArticleController', () => {
  let controller: ArticleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ArticleController],
      providers: [
        { provide: CreateArticleUseCase, useValue: {} },
        { provide: UpdateArticleStatusUseCase, useValue: {} },
        { provide: UpdateArticleUseCase, useValue: {} },
        { provide: GetArticleUseCase, useValue: {} },
        { provide: GetArticlesUseCase, useValue: {} },
        { provide: DeleteArticleUseCase, useValue: {} },
      ],
    }).compile();

    controller = module.get<ArticleController>(ArticleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
