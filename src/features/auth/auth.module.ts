import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './controllers/auth.controller';
import { OptionalJwtAuthGuard } from './guards/optional-jwt-auth.guard';
import { UserRepository } from './repositories/user.repository';
import { JwtStrategy } from './strategies/jwt.strategy';
import { LoginUseCase } from './use-cases/login.use-case';
import { RegisterUseCase } from './use-cases/register.use-case';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'super-secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    UserRepository,
    RegisterUseCase,
    LoginUseCase,
    JwtStrategy,
    OptionalJwtAuthGuard,
  ],
  exports: [UserRepository, JwtModule, OptionalJwtAuthGuard],
})
export class AuthModule {}
