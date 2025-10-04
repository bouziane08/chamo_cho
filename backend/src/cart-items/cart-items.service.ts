import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartItemsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateCartItemDto) {
    // تحقق من وجود السلة
    const cart = await this.prisma.cart.findUnique({
      where: { id: data.cartId },
    });
    if (!cart) throw new NotFoundException('Cart not found');

    return this.prisma.cartItem.create({ data });
  }

  findAll() {
    return this.prisma.cartItem.findMany({
      include: { product: true, cart: true },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.cartItem.findUnique({
      where: { id },
      include: { product: true },
    });
    if (!item) throw new NotFoundException('Cart item not found');
    return item;
  }

  async update(id: string, data: UpdateCartItemDto) {
    const item = await this.prisma.cartItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Cart item not found');

    return this.prisma.cartItem.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.cartItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Cart item not found');

    return this.prisma.cartItem.delete({ where: { id } });
  }
}
