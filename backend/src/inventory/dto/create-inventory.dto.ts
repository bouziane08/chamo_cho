// create-inventory.dto.ts
import { IsString, IsOptional, IsInt, Min } from 'class-validator';

export class CreateInventoryDto {
  @IsString()
  productId: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  quantity?: number;
}
