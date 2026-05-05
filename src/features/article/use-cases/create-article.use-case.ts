import { Injectable, BadRequestException } from '@nestjs/common';
import { ArticleRepository } from '../repositories/article.repository';
import { CreateArticleDto } from '../dto/create-article.dto';
import { ArticleService } from '../services/article.service';
import { ArticleWithRelations } from '../repositories/article.repository';
import { AuthorService } from '@/features/author';
import { CategoryService } from '@/features/category';
import { MediaService } from '@/features/media';
import { TagService } from '@/features/tag';
import { PinoLogger } from 'nestjs-pino';

export interface CreateArticleInput extends CreateArticleDto {
  authorId: string;
}

@Injectable()
export class CreateArticleUseCase {
  constructor(
    private readonly articleRepository: ArticleRepository,
    private readonly articleService: ArticleService,
    private readonly authorService: AuthorService,
    private readonly categoryService: CategoryService,
    private readonly tagService: TagService,
    private readonly mediaService: MediaService,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(CreateArticleUseCase.name);
  }

  async execute(dto: CreateArticleInput): Promise<ArticleWithRelations> {
    const authorExists = await this.authorService.findById(dto.authorId);
    if (!authorExists) {
      throw new BadRequestException('Author not found');
    }

    const categoryExists = await this.categoryService.findById(dto.categoryId);
    if (!categoryExists) {
      throw new BadRequestException('Category not found');
    }

    if (dto.thumbnailId) {
      const thumbnail = await this.mediaService.findById(dto.thumbnailId);
      if (!thumbnail) {
        throw new BadRequestException('Thumbnail not found');
      }
    }

    const tagIds = await this.tagService.resolveTagIds(
      dto.tagIds,
      dto.tagNames,
    );
    const slug = this.articleService.generateSlug(dto.title);

    const article = await this.articleRepository.create(
      {
        title: dto.title,
        excerpt: dto.excerpt,
        content: dto.content,
        categoryId: dto.categoryId,
        authorId: dto.authorId,
        thumbnailId: dto.thumbnailId,
        tagIds,
      },
      slug,
    );

    this.logger.info(
      {
        articleId: article.id,
        authorId: article.authorId,
        categoryId: article.categoryId,
        status: article.status,
      },
      'Article created successfully',
    );

    return article;
  }
}
