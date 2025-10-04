// create-tag.dto.ts
import { IsString } from 'class-validator';

export class CreateTagDto {
  @IsString()
  name: string;
}
