import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class GetTagsQueryDto {
  @ApiPropertyOptional({ example: 'nest' })
  @IsString()
  @IsOptional()
  q?: string;
}
