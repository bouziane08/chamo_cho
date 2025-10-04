// create-category-translation.dto.ts
import { IsString } from 'class-validator';

export class CreateCategoryTranslationDto {
  @IsString()
  categoryId: string;

  @IsString()
  language: string;

  @IsString()
  name: string;
}
