import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ResponseMessage } from '@/core/interceptors/response-message.decorator';
import { ApiSuccessResponseDoc } from '@/shared/utils/swagger-response.util';
import { RegisterUseCase } from '../use-cases/register.use-case';
import { LoginUseCase } from '../use-cases/login.use-case';
import { RegisterDto, LoginDto } from '../dto/auth.dto';
import {
  LoginResponseDto,
  RegisterResponseDto,
} from '../dto/auth-response.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase,
  ) {}

  @Post('register')
  @ResponseMessage('Akun berhasil dibuat.')
  @ApiSuccessResponseDoc(RegisterResponseDto)
  async register(@Body() dto: RegisterDto) {
    const user = await this.registerUseCase.execute(dto);
    return new RegisterResponseDto(user);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @ResponseMessage('Login berhasil.')
  @ApiSuccessResponseDoc(LoginResponseDto)
  async login(@Body() dto: LoginDto) {
    const token = await this.loginUseCase.execute(dto);
    return new LoginResponseDto(token);
  }
}
