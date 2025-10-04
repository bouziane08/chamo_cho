// src/app.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  // رسالة الترحيب
  getHello(): string {
    return 'Welcome to Chamosho API 🚀';
  }

  // يمكنك إضافة هنا وظائف مساعدة عامة لجميع الوحدات
  getStatus(): { status: string; version: string } {
    return { status: 'ok', version: '1.0.0' };
  }
}
