import { ApiProperty } from '@nestjs/swagger';

export class EmptyResponseDto {
  @ApiProperty({
    nullable: true,
    example: null,
  })
  value: null;
}
