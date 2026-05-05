import { ConflictException, Injectable } from '@nestjs/common';
import { CategoryRepository } from '../repositories/category.repository';
import { Category } from '@prisma/client';
import { slugify } from '@/shared/utils/slugify.util';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async findById(id: string): Promise<Category | null> {
    return this.categoryRepository.findById(id);
  }

  async create(name: string): Promise<Category> {
    const slug = slugify(name);
    const existingCategory = await this.categoryRepository.findBySlug(slug);

    if (existingCategory) {
      throw new ConflictException(`Category "${name}" already exists`);
    }

    return this.categoryRepository.create(name, slug);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.findAll();
  }
}
