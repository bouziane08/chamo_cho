// src/cart/dto/create-cart.dto.ts
export class CreateCartDto {
  userId: string;
  productId: string;
  quantity?: number; // افتراضي 1
}
