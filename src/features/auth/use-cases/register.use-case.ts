import { Injectable, ConflictException } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';
import { RegisterDto } from '../dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { User, Role } from '@prisma/client';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(RegisterUseCase.name);
  }

  async execute(dto: RegisterDto): Promise<Omit<User, 'password'>> {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      this.logger.warn(
        { email: dto.email },
        'Registration rejected because email already exists',
      );
      throw new ConflictException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userRepository.create({
      email: dto.email,
      name: dto.name,
      password: hashedPassword,
      role: Role.AUTHOR, // Default role for now
    });

    this.logger.info(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      'New author account registered',
    );

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
