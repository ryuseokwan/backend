import { Injectable } from '@nestjs/common';
import { Media } from '@prisma/client';
import { MediaRepository } from '../repositories/media.repository';

@Injectable()
export class MediaService {
  constructor(private readonly mediaRepository: MediaRepository) {}

  async findById(id: string): Promise<Media | null> {
    return this.mediaRepository.findById(id);
  }
}
