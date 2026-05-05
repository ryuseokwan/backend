import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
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
import { CreateTagDto } from '../dto/create-tag.dto';
import { GetTagsQueryDto } from '../dto/get-tags-query.dto';
import { TagResponseDto } from '../dto/tag-response.dto';
import { CreateTagUseCase } from '../use-cases/create-tag.use-case';
import { GetTagsUseCase } from '../use-cases/get-tags.use-case';

@Controller('tags')
@ApiTags('Tags')
@ApiBearerAuth()
export class TagController {
  constructor(
    private readonly createTagUseCase: CreateTagUseCase,
    private readonly getTagsUseCase: GetTagsUseCase,
  ) {}

  @Get()
  @ResponseMessage('Daftar tag berhasil diambil.')
  @ApiSuccessArrayResponseDoc(TagResponseDto)
  async findAll(@Query() query: GetTagsQueryDto) {
    const tags = await this.getTagsUseCase.execute(query.q);
    return tags.map((tag) => new TagResponseDto(tag));
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ResponseMessage('Tag berhasil dibuat.')
  @ApiSuccessResponseDoc(TagResponseDto)
  async create(@Body() dto: CreateTagDto) {
    const tag = await this.createTagUseCase.execute(dto.name);
    return new TagResponseDto(tag);
  }
}
