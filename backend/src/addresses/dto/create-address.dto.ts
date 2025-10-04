// create-address.dto.ts
import { IsString } from 'class-validator';

export class CreateAddressDto {
  @IsString()
  userId: string;

  @IsString()
  city: string;

  @IsString()
  country: string;

  @IsString()
  zip: string;
}
