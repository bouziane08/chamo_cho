// create-product-translation.dto.ts
import { IsString, IsOptional } from 'class-validator';

export class CreateProductTranslationDto {
  @IsString()
  productId: string;

  @IsString()
  language: string;

  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  shortDesc?: string;

  @IsOptional()
  @IsString()
  metaTitle?: string;

  @IsOptional()
  @IsString()
  metaDesc?: string;
}
