import { Injectable } from '@nestjs/common';
import { Tag } from '@prisma/client';
import { TagService } from '../services/tag.service';

@Injectable()
export class GetTagsUseCase {
  constructor(private readonly tagService: TagService) {}

  async execute(search?: string): Promise<Tag[]> {
    return this.tagService.findAll(search);
  }
}
