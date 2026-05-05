import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AuthorResponseDto } from '@/features/author/dto/author-response.dto';
import { CategoryResponseDto } from '@/features/category/dto/category-response.dto';
import { MediaResponseDto } from '@/features/media/dto/media-response.dto';
import { TagResponseDto } from '@/features/tag/dto/tag-response.dto';
import { ArticleStatus } from '@prisma/client';
import { ArticleWithRelations } from '../repositories/article.repository';

export class ArticleResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiPropertyOptional({ nullable: true })
  excerpt?: string | null;

  @ApiProperty()
  content: string;

  @ApiProperty({ enum: ArticleStatus })
  status: ArticleStatus;

  @ApiProperty({ type: () => AuthorResponseDto })
  author: AuthorResponseDto;

  @ApiProperty({ type: () => CategoryResponseDto })
  category: CategoryResponseDto;

  @ApiProperty({ type: () => TagResponseDto, isArray: true })
  tags: TagResponseDto[];

  @ApiPropertyOptional({ type: () => MediaResponseDto, nullable: true })
  thumbnail?: MediaResponseDto | null;

  @ApiPropertyOptional({ nullable: true })
  publishedAt?: Date | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(article: ArticleWithRelations) {
    this.id = article.id;
    this.title = article.title;
    this.slug = article.slug;
    this.excerpt = article.excerpt;
    this.content = article.content;
    this.status = article.status;
    this.author = new AuthorResponseDto(article.author);
    this.category = new CategoryResponseDto(article.category);
    this.tags = article.tags.map((tag) => new TagResponseDto(tag));
    this.thumbnail = article.thumbnail
      ? new MediaResponseDto(article.thumbnail)
      : null;
    this.publishedAt = article.publishedAt;
    this.createdAt = article.createdAt;
    this.updatedAt = article.updatedAt;
  }
}
