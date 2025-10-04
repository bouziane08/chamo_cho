import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSupportTicketDto } from './dto/create-support-ticket.dto';
import { UpdateSupportTicketDto } from './dto/update-support-ticket.dto';

@Injectable()
export class SupportTicketsService {
  constructor(private prisma: PrismaService) {}

  // إنشاء تذكرة دعم
  async create(data: CreateSupportTicketDto) {
    // تحقق من وجود المستخدم
    const user = await this.prisma.user.findUnique({
      where: { id: data.userId },
    });
    if (!user) throw new NotFoundException('User not found');

    return this.prisma.supportTicket.create({ data });
  }

  // جلب كل التذاكر (للاستخدام الإداري)
  findAll() {
    return this.prisma.supportTicket.findMany({ include: { user: true } });
  }

  // جلب تذكرة واحدة
  async findOne(id: string) {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!ticket) throw new NotFoundException('Support ticket not found');
    return ticket;
  }

  // تحديث تذكرة
  async update(id: string, data: UpdateSupportTicketDto) {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id },
    });
    if (!ticket) throw new NotFoundException('Support ticket not found');

    return this.prisma.supportTicket.update({ where: { id }, data });
  }

  // حذف تذكرة
  async remove(id: string) {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id },
    });
    if (!ticket) throw new NotFoundException('Support ticket not found');

    return this.prisma.supportTicket.delete({ where: { id } });
  }
}
