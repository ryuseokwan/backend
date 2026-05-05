import { Injectable } from '@nestjs/common';
import { Tag } from '@prisma/client';
import { TagService } from '../services/tag.service';

@Injectable()
export class CreateTagUseCase {
  constructor(private readonly tagService: TagService) {}

  async execute(name: string): Promise<Tag> {
    return this.tagService.create(name);
  }
}
