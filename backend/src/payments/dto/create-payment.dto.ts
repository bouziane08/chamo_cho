// create-payment.dto.ts
import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreatePaymentDto {
  @IsString()
  orderId: string;

  @IsNumber()
  amount: number;

  @IsString()
  method: string;

  @IsOptional()
  @IsEnum(['PENDING', 'PAID', 'FAILED', 'REFUNDED'])
  status?: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

  @IsString()
  currencyId: string;
}
