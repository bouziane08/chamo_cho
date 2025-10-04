import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateOrderItemDto } from './dto/create-order-item.dto';
import { UpdateOrderItemDto } from './dto/update-order-item.dto';

@Injectable()
export class OrderItemsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateOrderItemDto) {
    const order = await this.prisma.order.findUnique({
      where: { id: data.orderId },
    });
    if (!order) throw new NotFoundException('Order not found');

    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    return this.prisma.orderItem.create({ data });
  }

  findAll() {
    return this.prisma.orderItem.findMany({
      include: { product: true, order: true },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.orderItem.findUnique({
      where: { id },
      include: { product: true, order: true },
    });
    if (!item) throw new NotFoundException('Order item not found');
    return item;
  }

  async update(id: string, data: UpdateOrderItemDto) {
    const item = await this.prisma.orderItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Order item not found');

    return this.prisma.orderItem.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.orderItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Order item not found');

    return this.prisma.orderItem.delete({ where: { id } });
  }
}
