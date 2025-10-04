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

@Controller('admin/orders')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminOrdersController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.order.findMany({
      include: {
        user: true,
        currency: true,
        items: true,
        payment: true,
        shipping: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.order.findUnique({
      where: { id },
      include: {
        user: true,
        currency: true,
        items: true,
        payment: true,
        shipping: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.OrderUncheckedCreateInput) {
    return this.prisma.order.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.OrderUncheckedUpdateInput,
  ) {
    return this.prisma.order.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.order.delete({
      where: { id },
    });
  }
}
