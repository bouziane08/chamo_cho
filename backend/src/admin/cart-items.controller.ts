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
import { RolesGuard } from './auth/roles.guard';
import { Roles } from './auth/roles.decorator';
import { Role, Prisma } from '@prisma/client';

@Controller('admin/cart-items')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminCartItemsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.cartItem.findMany({
      include: {
        cart: true,
        product: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.cartItem.findUnique({
      where: { id },
      include: {
        cart: true,
        product: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.CartItemUncheckedCreateInput) {
    return this.prisma.cartItem.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.CartItemUncheckedUpdateInput,
  ) {
    return this.prisma.cartItem.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.cartItem.delete({
      where: { id },
    });
  }
}
