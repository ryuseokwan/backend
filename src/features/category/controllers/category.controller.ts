import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ResponseMessage } from '@/core/interceptors/response-message.decorator';
import {
  ApiSuccessArrayResponseDoc,
  ApiSuccessResponseDoc,
} from '@/shared/utils/swagger-response.util';
import { Role } from '@prisma/client';
import { Roles } from '@/features/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/auth/guards/roles.guard';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { CategoryResponseDto } from '../dto/category-response.dto';
import { CreateCategoryUseCase } from '../use-cases/create-category.use-case';
import { GetCategoriesUseCase } from '../use-cases/get-categories.use-case';

@Controller('categories')
@ApiTags('Categories')
@ApiBearerAuth()
export class CategoryController {
  constructor(
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly getCategoriesUseCase: GetCategoriesUseCase,
  ) {}

  @Get()
  @ResponseMessage('Daftar kategori berhasil diambil.')
  @ApiSuccessArrayResponseDoc(CategoryResponseDto)
  async findAll() {
    const categories = await this.getCategoriesUseCase.execute();
    return categories.map((category) => new CategoryResponseDto(category));
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ResponseMessage('Kategori berhasil dibuat.')
  @ApiSuccessResponseDoc(CategoryResponseDto)
  async create(@Body() dto: CreateCategoryDto) {
    const category = await this.createCategoryUseCase.execute(dto.name);
    return new CategoryResponseDto(category);
  }
}
