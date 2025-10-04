// src/notifications/dto/create-notification.dto.ts
import { IsString, IsOptional, IsEnum } from 'class-validator';
import { NotificationType, RelatedEntity } from '@prisma/client';

export class CreateNotificationDto {
  @IsString()
  title: string;

  @IsString()
  message: string;

  @IsOptional()
  userId?: string;

  @IsOptional()
  @IsEnum(NotificationType)
  type?: NotificationType;

  @IsOptional()
  relatedId?: string;

  @IsOptional()
  @IsEnum(RelatedEntity)
  relatedType?: RelatedEntity;
}
