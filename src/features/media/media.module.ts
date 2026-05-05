import { Module } from '@nestjs/common';
import { MediaController } from './controllers/media.controller';
import { MediaRepository } from './repositories/media.repository';
import { MediaStorageService } from './services/media-storage.service';
import { MediaService } from './services/media.service';
import { GetMediaUseCase } from './use-cases/get-media.use-case';
import { UploadMediaUseCase } from './use-cases/upload-media.use-case';

@Module({
  controllers: [MediaController],
  providers: [
    MediaService,
    MediaStorageService,
    MediaRepository,
    UploadMediaUseCase,
    GetMediaUseCase,
  ],
  exports: [MediaService],
})
export class MediaModule {}
