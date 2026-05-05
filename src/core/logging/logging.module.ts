import { Global, Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { createPinoLoggerOptions } from './pino.config';

@Global()
@Module({
  imports: [LoggerModule.forRoot(createPinoLoggerOptions())],
  exports: [LoggerModule],
})
export class LoggingModule {}
