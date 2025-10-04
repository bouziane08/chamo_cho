import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';

@Injectable()
export class ActivityLogsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateActivityLogDto) {
    // التحقق من وجود المستخدم إذا تم تحديد userId
    if (data.userId) {
      const user = await this.prisma.user.findUnique({
        where: { id: data.userId },
      });
      if (!user) throw new NotFoundException('User not found');
    }

    return this.prisma.activityLog.create({ data });
  }

  findAll() {
    return this.prisma.activityLog.findMany({ include: { user: true } });
  }

  async findOne(id: string) {
    const log = await this.prisma.activityLog.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!log) throw new NotFoundException('Activity log not found');
    return log;
  }

  async update(id: string, data: UpdateActivityLogDto) {
    const log = await this.prisma.activityLog.findUnique({ where: { id } });
    if (!log) throw new NotFoundException('Activity log not found');

    return this.prisma.activityLog.update({ where: { id }, data });
  }

  async remove(id: string) {
    const log = await this.prisma.activityLog.findUnique({ where: { id } });
    if (!log) throw new NotFoundException('Activity log not found');

    return this.prisma.activityLog.delete({ where: { id } });
  }
}
