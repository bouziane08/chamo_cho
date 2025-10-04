// create-order-item.dto.ts
import { IsString, IsNumber, Min } from 'class-validator';

export class CreateOrderItemDto {
  @IsString()
  orderId: string;

  @IsString()
  productId: string;

  @IsNumber()
  @Min(1)
  quantity: number;

  @IsNumber()
  price: number;
}
