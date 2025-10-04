import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductTranslationDto } from './dto/create-product-translation.dto';
import { UpdateProductTranslationDto } from './dto/update-product-translation.dto';

@Injectable()
export class ProductTranslationsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProductTranslationDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    return this.prisma.productTranslation.create({ data });
  }

  findAll() {
    return this.prisma.productTranslation.findMany({
      include: { product: true },
    });
  }

  async findOne(id: string) {
    const translation = await this.prisma.productTranslation.findUnique({
      where: { id },
      include: { product: true },
    });
    if (!translation)
      throw new NotFoundException('Product translation not found');
    return translation;
  }

  async update(id: string, data: UpdateProductTranslationDto) {
    const translation = await this.prisma.productTranslation.findUnique({
      where: { id },
    });
    if (!translation)
      throw new NotFoundException('Product translation not found');

    return this.prisma.productTranslation.update({ where: { id }, data });
  }

  async remove(id: string) {
    const translation = await this.prisma.productTranslation.findUnique({
      where: { id },
    });
    if (!translation)
      throw new NotFoundException('Product translation not found');

    return this.prisma.productTranslation.delete({ where: { id } });
  }
}
