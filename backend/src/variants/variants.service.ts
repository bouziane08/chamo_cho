import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateVariantDto } from './dto/create-variant.dto';
import { UpdateVariantDto } from './dto/update-variant.dto';

@Injectable()
export class VariantsService {
  constructor(private prisma: PrismaService) {}

  // إنشاء نسخة جديدة من المنتج
  async create(data: CreateVariantDto) {
    // تحقق من وجود المنتج
    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    return this.prisma.variant.create({ data });
  }

  // جلب كل النسخ
  findAll() {
    return this.prisma.variant.findMany({ include: { product: true } });
  }

  // جلب نسخة واحدة
  async findOne(id: string) {
    const variant = await this.prisma.variant.findUnique({
      where: { id },
      include: { product: true },
    });
    if (!variant) throw new NotFoundException('Variant not found');
    return variant;
  }

  // تحديث نسخة
  async update(id: string, data: UpdateVariantDto) {
    const variant = await this.prisma.variant.findUnique({ where: { id } });
    if (!variant) throw new NotFoundException('Variant not found');

    return this.prisma.variant.update({ where: { id }, data });
  }

  // حذف نسخة
  async remove(id: string) {
    const variant = await this.prisma.variant.findUnique({ where: { id } });
    if (!variant) throw new NotFoundException('Variant not found');

    return this.prisma.variant.delete({ where: { id } });
  }
}
