// create-cart-item.dto.ts
import { IsString, IsOptional, IsInt, Min } from 'class-validator';

export class CreateCartItemDto {
  @IsString()
  cartId: string;

  @IsString()
  productId: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;
}
