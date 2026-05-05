import { ApiProperty } from '@nestjs/swagger';
import { Tag } from '@prisma/client';

export class TagResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(tag: Tag) {
    this.id = tag.id;
    this.name = tag.name;
    this.slug = tag.slug;
    this.createdAt = tag.createdAt;
    this.updatedAt = tag.updatedAt;
  }
}
