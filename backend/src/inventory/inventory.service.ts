import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateInventoryDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    return this.prisma.inventory.create({ data });
  }

  findAll() {
    return this.prisma.inventory.findMany({ include: { product: true } });
  }

  async findOne(productId: string) {
    const inventory = await this.prisma.inventory.findUnique({
      where: { productId },
      include: { product: true },
    });
    if (!inventory) throw new NotFoundException('Inventory not found');
    return inventory;
  }

  async update(productId: string, data: UpdateInventoryDto) {
    const inventory = await this.prisma.inventory.findUnique({
      where: { productId },
    });
    if (!inventory) throw new NotFoundException('Inventory not found');

    return this.prisma.inventory.update({ where: { productId }, data });
  }

  async remove(productId: string) {
    const inventory = await this.prisma.inventory.findUnique({
      where: { productId },
    });
    if (!inventory) throw new NotFoundException('Inventory not found');

    return this.prisma.inventory.delete({ where: { productId } });
  }
}
