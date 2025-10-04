import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from '../prisma/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService, // للتحقق من الاتصال بالـ DB
  ) {}

  // route الجذر
  @Get()
  getRoot() {
    return { message: this.appService.getHello() };
  }

  // route health check
  @Get('health')
  async health() {
    try {
      // اختبار الاتصال بالقاعدة
      await this.prisma.$queryRaw`SELECT 1`;
      return {
        status: 'ok',
        database: 'connected',
      };
    } catch (error) {
      return {
        status: 'error',
        database: 'disconnected',
        error: (error as Error).message,
      };
    }
  }
}
