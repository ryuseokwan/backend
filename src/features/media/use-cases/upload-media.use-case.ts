import { Injectable, BadRequestException } from '@nestjs/common';
import { MediaRepository } from '../repositories/media.repository';
import { Media } from '@prisma/client';
import { MediaStorageService } from '../services/media-storage.service';

@Injectable()
export class UploadMediaUseCase {
  constructor(
    private readonly mediaRepository: MediaRepository,
    private readonly mediaStorageService: MediaStorageService,
  ) {}

  async execute(file: Express.Multer.File): Promise<Media> {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    // 1. Upload to storage (S3/local) and get URL
    const url = await this.mediaStorageService.uploadFile(file);

    // 2. Save metadata to DB
    return this.mediaRepository.create({
      filename: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      url,
    });
  }
}
