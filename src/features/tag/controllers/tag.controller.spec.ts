import { Test, TestingModule } from '@nestjs/testing';
import { TagController } from './tag.controller';
import { CreateTagUseCase } from '../use-cases/create-tag.use-case';
import { GetTagsUseCase } from '../use-cases/get-tags.use-case';

describe('TagController', () => {
  let controller: TagController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TagController],
      providers: [
        { provide: CreateTagUseCase, useValue: {} },
        { provide: GetTagsUseCase, useValue: {} },
      ],
    }).compile();

    controller = module.get<TagController>(TagController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
