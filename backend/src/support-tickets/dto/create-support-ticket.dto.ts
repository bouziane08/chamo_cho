// create-support-ticket.dto.ts
import { IsString, IsOptional, IsIn } from 'class-validator';

export class CreateSupportTicketDto {
  @IsString()
  userId: string;

  @IsString()
  subject: string;

  @IsString()
  message: string;

  @IsOptional()
  @IsIn(['OPEN', 'CLOSED'])
  status?: 'OPEN' | 'CLOSED';
}
