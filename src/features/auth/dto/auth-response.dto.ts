import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class RegisterResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ enum: Role })
  role: Role;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: RegisterResponseDto) {
    Object.assign(this, partial);
  }
}

export class LoginResponseDto {
  @ApiProperty()
  accessToken: string;

  constructor(partial: LoginResponseDto) {
    Object.assign(this, partial);
  }
}
