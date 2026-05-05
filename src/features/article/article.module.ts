import { Module } from '@nestjs/common';
import { AuthorModule } from '../author';
import { CategoryModule } from '../category';
import { MediaModule } from '../media';
import { TagModule } from '../tag';
import { ArticleController } from './controllers/article.controller';
import { ArticleRepository } from './repositories/article.repository';
import { ArticleService } from './services/article.service';
import { CreateArticleUseCase } from './use-cases/create-article.use-case';
import { DeleteArticleUseCase } from './use-cases/delete-article.use-case';
import { GetArticleUseCase } from './use-cases/get-article.use-case';
import { GetArticlesUseCase } from './use-cases/get-articles.use-case';
import { UpdateArticleStatusUseCase } from './use-cases/update-article-status.use-case';
import { UpdateArticleUseCase } from './use-cases/update-article.use-case';

@Module({
  imports: [AuthorModule, CategoryModule, TagModule, MediaModule],
  controllers: [ArticleController],
  providers: [
    ArticleService,
    ArticleRepository,
    CreateArticleUseCase,
    UpdateArticleStatusUseCase,
    UpdateArticleUseCase,
    GetArticleUseCase,
    GetArticlesUseCase,
    DeleteArticleUseCase,
  ],
})
export class ArticleModule {}
