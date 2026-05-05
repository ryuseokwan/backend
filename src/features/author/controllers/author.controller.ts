import { Controller, Get, Param } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ResponseMessage } from '@/core/interceptors/response-message.decorator';
import {
  ApiSuccessArrayResponseDoc,
  ApiSuccessResponseDoc,
} from '@/shared/utils/swagger-response.util';
import { AuthorResponseDto } from '../dto/author-response.dto';
import { GetAuthorUseCase } from '../use-cases/get-author.use-case';
import { GetAuthorsUseCase } from '../use-cases/get-authors.use-case';

@Controller('authors')
@ApiTags('Authors')
@ApiBearerAuth()
export class AuthorController {
  constructor(
    private readonly getAuthorsUseCase: GetAuthorsUseCase,
    private readonly getAuthorUseCase: GetAuthorUseCase,
  ) {}

  @Get()
  @ResponseMessage('Daftar penulis berhasil diambil.')
  @ApiSuccessArrayResponseDoc(AuthorResponseDto)
  async findAll() {
    const authors = await this.getAuthorsUseCase.execute();
    return authors.map((author) => new AuthorResponseDto(author));
  }

  @Get(':id')
  @ResponseMessage('Detail penulis berhasil diambil.')
  @ApiSuccessResponseDoc(AuthorResponseDto)
  async findOne(@Param('id') id: string) {
    const author = await this.getAuthorUseCase.execute(id);
    return new AuthorResponseDto(author);
  }
}
