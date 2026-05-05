import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TagRepository } from '../repositories/tag.repository';
import { Tag } from '@prisma/client';
import { slugify } from '@/shared/utils/slugify.util';

@Injectable()
export class TagService {
  constructor(private readonly tagRepository: TagRepository) {}

  async verifyTagsExist(ids: string[]): Promise<boolean> {
    const tags = await this.tagRepository.findByIds(ids);
    return tags.length === ids.length;
  }

  async resolveTagIds(
    tagIds?: string[],
    tagNames?: string[],
  ): Promise<string[]> {
    const resolvedIds = new Set<string>();

    if (tagIds?.length) {
      const existingTags = await this.tagRepository.findByIds(tagIds);
      if (existingTags.length !== tagIds.length) {
        throw new NotFoundException('One or more tags are invalid');
      }

      for (const tag of existingTags) {
        resolvedIds.add(tag.id);
      }
    }

    if (tagNames?.length) {
      for (const tagName of tagNames) {
        const slug = slugify(tagName);
        const existingTag = await this.tagRepository.findBySlug(slug);
        const tag =
          existingTag ?? (await this.tagRepository.create(tagName, slug));
        resolvedIds.add(tag.id);
      }
    }

    return [...resolvedIds];
  }

  async create(name: string): Promise<Tag> {
    const slug = slugify(name);
    const existingTag = await this.tagRepository.findBySlug(slug);

    if (existingTag) {
      throw new ConflictException(`Tag "${name}" already exists`);
    }

    return this.tagRepository.create(name, slug);
  }

  async findAll(search?: string): Promise<Tag[]> {
    return this.tagRepository.findAll(search);
  }
}
