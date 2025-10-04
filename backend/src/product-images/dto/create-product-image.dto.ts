// create-product-image.dto.ts
import { IsString, IsOptional, IsUrl } from 'class-validator';

export class CreateProductImageDto {
  @IsString()
  productId: string;

  @IsString()
  @IsUrl()
  url: string;

  @IsOptional()
  @IsString()
  alt?: string;
}
