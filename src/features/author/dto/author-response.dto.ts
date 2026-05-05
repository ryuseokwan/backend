import { ApiProperty } from '@nestjs/swagger';
import { Role, User } from '@prisma/client';

export class AuthorResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ enum: Role })
  role: Role;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(author: User) {
    this.id = author.id;
    this.name = author.name;
    this.role = author.role;
    this.createdAt = author.createdAt;
    this.updatedAt = author.updatedAt;
  }
}
