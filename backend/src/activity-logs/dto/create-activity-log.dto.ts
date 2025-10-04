// create-activity-log.dto.ts
import { IsOptional, IsString } from 'class-validator';

export class CreateActivityLogDto {
  @IsOptional()
  @IsString()
  userId?: string;

  @IsString()
  action: string;

  @IsOptional()
  metadata?: any;
}
