import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ResponseMessage } from '@/core/interceptors/response-message.decorator';
import {
  ApiSuccessPaginatedResponseDoc,
  ApiSuccessResponseDoc,
} from '@/shared/utils/swagger-response.util';
import { Role } from '@prisma/client';
import type {
  AuthenticatedRequest,
  OptionalAuthenticatedRequest,
} from '@/shared/types/authenticated-request.type';
import { ArticleResponseDto } from '../dto/article-response.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../../auth/guards/optional-jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { CreateArticleDto } from '../dto/create-article.dto';
import { GetArticlesQueryDto } from '../dto/get-articles-query.dto';
import { UpdateArticleStatusDto } from '../dto/update-article-status.dto';
import { UpdateArticleDto } from '../dto/update-article.dto';
import { CreateArticleUseCase } from '../use-cases/create-article.use-case';
import { DeleteArticleUseCase } from '../use-cases/delete-article.use-case';
import { GetArticleUseCase } from '../use-cases/get-article.use-case';
import { GetArticlesUseCase } from '../use-cases/get-articles.use-case';
import { UpdateArticleStatusUseCase } from '../use-cases/update-article-status.use-case';
import { UpdateArticleUseCase } from '../use-cases/update-article.use-case';

@Controller('articles')
@ApiTags('Articles')
@ApiBearerAuth()
export class ArticleController {
  constructor(
    private readonly createArticleUseCase: CreateArticleUseCase,
    private readonly updateArticleStatusUseCase: UpdateArticleStatusUseCase,
    private readonly updateArticleUseCase: UpdateArticleUseCase,
    private readonly getArticleUseCase: GetArticleUseCase,
    private readonly getArticlesUseCase: GetArticlesUseCase,
    private readonly deleteArticleUseCase: DeleteArticleUseCase,
  ) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  @ResponseMessage('Daftar artikel berhasil diambil.')
  @ApiSuccessPaginatedResponseDoc(ArticleResponseDto)
  async findAll(
    @Query() query: GetArticlesQueryDto,
    @Request() req: OptionalAuthenticatedRequest,
  ) {
    const result = await this.getArticlesUseCase.execute(query, req.user);
    return {
      data: result.data.map((article) => new ArticleResponseDto(article)),
      meta: result.meta,
    };
  }

  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  @ResponseMessage('Detail artikel berhasil diambil.')
  @ApiSuccessResponseDoc(ArticleResponseDto)
  async findOne(
    @Param('id') id: string,
    @Request() req: OptionalAuthenticatedRequest,
  ) {
    const article = await this.getArticleUseCase.execute(id, req.user);
    return new ArticleResponseDto(article);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.AUTHOR, Role.ADMIN)
  @ResponseMessage('Artikel berhasil dibuat.')
  @ApiSuccessResponseDoc(ArticleResponseDto)
  async create(
    @Body() createDto: CreateArticleDto,
    @Request() req: AuthenticatedRequest,
  ) {
    const article = await this.createArticleUseCase.execute({
      ...createDto,
      authorId: req.user.id,
    });
    return new ArticleResponseDto(article);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.AUTHOR, Role.ADMIN)
  @ResponseMessage('Artikel berhasil diperbarui.')
  @ApiSuccessResponseDoc(ArticleResponseDto)
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateArticleDto,
    @Request() req: AuthenticatedRequest,
  ) {
    const article = await this.updateArticleUseCase.execute({
      id,
      ...updateDto,
      actor: req.user,
    });
    return new ArticleResponseDto(article);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.AUTHOR, Role.ADMIN)
  @ResponseMessage('Status artikel berhasil diperbarui.')
  @ApiSuccessResponseDoc(ArticleResponseDto)
  async updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateArticleStatusDto,
    @Request() req: AuthenticatedRequest,
  ) {
    const article = await this.updateArticleStatusUseCase.execute({
      id,
      status: updateStatusDto.status,
      actor: req.user,
    });
    return new ArticleResponseDto(article);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.AUTHOR, Role.ADMIN)
  @ResponseMessage('Artikel berhasil dihapus.')
  async remove(@Param('id') id: string, @Request() req: AuthenticatedRequest) {
    await this.deleteArticleUseCase.execute(id, req.user);
    return null;
  }
}
