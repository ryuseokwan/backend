import { Test, TestingModule } from '@nestjs/testing';
import { MediaController } from './media.controller';
import { GetMediaUseCase } from '../use-cases/get-media.use-case';
import { UploadMediaUseCase } from '../use-cases/upload-media.use-case';

describe('MediaController', () => {
  let controller: MediaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MediaController],
      providers: [
        { provide: UploadMediaUseCase, useValue: {} },
        { provide: GetMediaUseCase, useValue: {} },
      ],
    }).compile();

    controller = module.get<MediaController>(MediaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
