import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import {
  Controller,
  FileTypeValidator,
  Get,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ResponseMessage } from '@/core/interceptors/response-message.decorator';
import { ApiSuccessResponseDoc } from '@/shared/utils/swagger-response.util';
import { FileInterceptor } from '@nestjs/platform-express';
import { Role } from '@prisma/client';
import { Roles } from '@/features/auth/decorators/roles.decorator';
import { JwtAuthGuard } from '@/features/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/features/auth/guards/roles.guard';
import { MediaResponseDto } from '../dto/media-response.dto';
import { GetMediaUseCase } from '../use-cases/get-media.use-case';
import { UploadMediaUseCase } from '../use-cases/upload-media.use-case';

@Controller('media')
@ApiTags('Media')
@ApiBearerAuth()
export class MediaController {
  constructor(
    private readonly uploadMediaUseCase: UploadMediaUseCase,
    private readonly getMediaUseCase: GetMediaUseCase,
  ) {}

  @Get(':id')
  @ResponseMessage('Detail media berhasil diambil.')
  @ApiSuccessResponseDoc(MediaResponseDto)
  async findOne(@Param('id') id: string) {
    const media = await this.getMediaUseCase.execute(id);
    return new MediaResponseDto(media);
  }

  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.AUTHOR, Role.ADMIN)
  @ResponseMessage('Media berhasil diunggah.')
  @ApiSuccessResponseDoc(MediaResponseDto)
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
      required: ['file'],
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 5 }), // 5MB
          new FileTypeValidator({
            fileType: /(jpg|jpeg|png|webp)$/i,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    const media = await this.uploadMediaUseCase.execute(file);
    return new MediaResponseDto(media);
  }
}
