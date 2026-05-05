import { Injectable, NotFoundException } from '@nestjs/common';
import { Media } from '@prisma/client';
import { MediaService } from '../services/media.service';

@Injectable()
export class GetMediaUseCase {
  constructor(private readonly mediaService: MediaService) {}

  async execute(id: string): Promise<Media> {
    const media = await this.mediaService.findById(id);
    if (!media) {
      throw new NotFoundException(`Media with id ${id} not found`);
    }

    return media;
  }
}
