import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ApiPaginationMetaDto {
  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 42 })
  total: number;

  @ApiProperty({ example: 5 })
  totalPages: number;
}

export class ApiSuccessEnvelopeDto {
  @ApiProperty({ example: true })
  success: true;

  @ApiProperty({ example: 'Data berhasil diambil.' })
  message: string;

  @ApiPropertyOptional({
    type: Object,
    description: 'Data response akan diisi oleh DTO sesuai endpoint.',
  })
  data?: unknown;

  @ApiPropertyOptional({
    type: () => ApiPaginationMetaDto,
    description: 'Metadata tambahan, biasanya untuk response paginasi.',
  })
  meta?: ApiPaginationMetaDto;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ResponseBodyWithMeta<T> {
  data: T;
  meta?: Record<string, unknown>;
}
