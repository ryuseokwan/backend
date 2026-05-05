import { Injectable } from '@nestjs/common';
import { Category } from '@prisma/client';
import { CategoryService } from '../services/category.service';

@Injectable()
export class CreateCategoryUseCase {
  constructor(private readonly categoryService: CategoryService) {}

  async execute(name: string): Promise<Category> {
    return this.categoryService.create(name);
  }
}
