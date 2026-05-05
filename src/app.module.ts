import { Module } from '@nestjs/common';
import { DatabaseModule } from './core/database/database.module';
import { LoggingModule } from './core/logging/logging.module';
import { ArticleModule } from './features/article';
import { CategoryModule } from './features/category';
import { TagModule } from './features/tag';
import { AuthorModule } from './features/author';
import { MediaModule } from './features/media';
import { AuthModule } from './features/auth';

@Module({
  imports: [
    LoggingModule,
    DatabaseModule,
    AuthModule,
    ArticleModule,
    CategoryModule,
    TagModule,
    AuthorModule,
    MediaModule,
  ],
})
export class AppModule {}
