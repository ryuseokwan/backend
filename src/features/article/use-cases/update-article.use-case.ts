import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateArticleDto } from '../dto/update-article.dto';
import { CategoryService } from '@/features/category';
import { MediaService } from '@/features/media';
import { TagService } from '@/features/tag';
import { AuthenticatedUser } from '@/shared/types/authenticated-request.type';
import {
  ArticleRepository,
  ArticleWithRelations,
} from '../repositories/article.repository';
import { ArticleService } from '../services/article.service';

export interface UpdateArticleData extends UpdateArticleDto {
  id: string;
  actor: AuthenticatedUser;
}

@Injectable()
export class UpdateArticleUseCase {
  constructor(
    private readonly articleRepository: ArticleRepository,
    private readonly articleService: ArticleService,
    private readonly categoryService: CategoryService,
    private readonly tagService: TagService,
    private readonly mediaService: MediaService,
  ) {}

  async execute(data: UpdateArticleData): Promise<ArticleWithRelations> {
    const { id, ...updateData } = data;
    const article = await this.articleRepository.findById(id);

    if (!article) {
      throw new NotFoundException(`Article with id ${id} not found`);
    }

    if (data.actor.role !== 'ADMIN' && article.authorId !== data.actor.id) {
      throw new ForbiddenException(
        'You are not allowed to update this article',
      );
    }

    if (updateData.categoryId) {
      const categoryExists = await this.categoryService.findById(
        updateData.categoryId,
      );
      if (!categoryExists) {
        throw new NotFoundException(
          `Category with id ${updateData.categoryId} not found`,
        );
      }
    }

    if (updateData.thumbnailId) {
      const thumbnail = await this.mediaService.findById(
        updateData.thumbnailId,
      );
      if (!thumbnail) {
        throw new NotFoundException(
          `Media with id ${updateData.thumbnailId} not found`,
        );
      }
    }

    const tagIds = await this.tagService.resolveTagIds(
      updateData.tagIds,
      updateData.tagNames,
    );
    const nextSlug =
      updateData.title && updateData.title !== article.title
        ? this.articleService.generateSlug(updateData.title)
        : undefined;

    return this.articleRepository.update(
      id,
      {
        ...updateData,
        tagIds: tagIds.length > 0 ? tagIds : updateData.tagIds,
      },
      nextSlug,
    );
  }
}
