import { Module } from '@nestjs/common';
import { TagController } from './controllers/tag.controller';
import { TagService } from './services/tag.service';
import { TagRepository } from './repositories/tag.repository';
import { CreateTagUseCase } from './use-cases/create-tag.use-case';
import { GetTagsUseCase } from './use-cases/get-tags.use-case';

@Module({
  controllers: [TagController],
  providers: [TagService, TagRepository, CreateTagUseCase, GetTagsUseCase],
  exports: [TagService],
})
export class TagModule {}
