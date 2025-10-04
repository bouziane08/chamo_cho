// create-category.dto.ts
import { IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  name?: string; // اسم فئة افتراضي أو يمكن الحذف إذا تريد فقط الترجمات
}
