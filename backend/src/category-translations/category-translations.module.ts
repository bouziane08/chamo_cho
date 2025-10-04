import { Module } from '@nestjs/common';
import { CategoryTranslationsController } from './category-translations.controller';
import { CategoryTranslationsService } from './category-translations.service';

@Module({
  controllers: [CategoryTranslationsController],
  providers: [CategoryTranslationsService],
})
export class CategoryTranslationsModule {}
