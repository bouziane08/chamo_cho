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

@Controller('admin/cart')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminCartController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.cart.findMany({
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.cart.findUnique({
      where: { id },
      include: {
        user: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.CartUncheckedCreateInput) {
    return this.prisma.cart.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.CartUncheckedUpdateInput,
  ) {
    return this.prisma.cart.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.cart.delete({
      where: { id },
    });
  }
}
