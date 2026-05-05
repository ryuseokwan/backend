import { ApiProperty } from '@nestjs/swagger';
import { Media } from '@prisma/client';

export class MediaResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  filename: string;

  @ApiProperty()
  url: string;

  @ApiProperty()
  mimeType: string;

  @ApiProperty()
  size: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(media: Media) {
    this.id = media.id;
    this.filename = media.filename;
    this.url = media.url;
    this.mimeType = media.mimeType;
    this.size = media.size;
    this.createdAt = media.createdAt;
    this.updatedAt = media.updatedAt;
  }
}
