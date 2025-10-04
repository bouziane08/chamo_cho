// create-shipping-method.dto.ts
import { IsString, IsNumber, Min } from 'class-validator';

export class CreateShippingMethodDto {
  @IsString()
  name: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  estimatedDays: number;
}
