// create-wishlist-item.dto.ts
import { IsString } from 'class-validator';

export class CreateWishlistItemDto {
  @IsString()
  wishlistId: string;

  @IsString()
  productId: string;
}
