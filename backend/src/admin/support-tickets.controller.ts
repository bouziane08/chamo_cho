import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Roles } from './auth/roles.decorator';
import { RolesGuard } from './auth/roles.guard';
import { Role, Prisma } from '@prisma/client';

@Controller('admin/support-tickets')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminSupportTicketsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.supportTicket.findMany({
      include: {
        user: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.supportTicket.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.SupportTicketUncheckedCreateInput) {
    return this.prisma.supportTicket.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.SupportTicketUncheckedUpdateInput,
  ) {
    return this.prisma.supportTicket.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.supportTicket.delete({
      where: { id },
    });
  }
}
