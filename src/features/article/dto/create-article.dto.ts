import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateArticleDto {
  @ApiProperty({ example: 'My First Article' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({ example: 'A short summary' })
  @IsString()
  @IsOptional()
  excerpt?: string;

  @ApiProperty({ example: '<p>The content of the article</p>' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ example: 'uuid-1234' })
  @IsUUID()
  categoryId: string;

  @ApiPropertyOptional({ type: [String], example: ['uuid-tag1', 'uuid-tag2'] })
  @IsArray()
  @IsUUID('all', { each: true })
  @IsOptional()
  tagIds?: string[];

  @ApiPropertyOptional({ type: [String], example: ['nestjs', 'postgresql'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tagNames?: string[];

  @ApiPropertyOptional({ example: 'uuid-media-1234' })
  @IsUUID()
  @IsOptional()
  thumbnailId?: string;
}
