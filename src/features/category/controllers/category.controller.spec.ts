import { Test, TestingModule } from '@nestjs/testing';
import { CategoryController } from './category.controller';
import { CreateCategoryUseCase } from '../use-cases/create-category.use-case';
import { GetCategoriesUseCase } from '../use-cases/get-categories.use-case';

describe('CategoryController', () => {
  let controller: CategoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryController],
      providers: [
        { provide: CreateCategoryUseCase, useValue: {} },
        { provide: GetCategoriesUseCase, useValue: {} },
      ],
    }).compile();

    controller = module.get<CategoryController>(CategoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
