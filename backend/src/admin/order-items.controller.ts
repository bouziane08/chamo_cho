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

@Controller('admin/order-items')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminOrderItemsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.orderItem.findMany({
      include: {
        order: true,
        product: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.orderItem.findUnique({
      where: { id },
      include: {
        order: true,
        product: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.OrderItemUncheckedCreateInput) {
    return this.prisma.orderItem.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.OrderItemUncheckedUpdateInput,
  ) {
    return this.prisma.orderItem.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.orderItem.delete({
      where: { id },
    });
  }
}
