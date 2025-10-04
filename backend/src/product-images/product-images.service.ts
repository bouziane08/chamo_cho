import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductImageDto } from './dto/create-product-image.dto';
import { UpdateProductImageDto } from './dto/update-product-image.dto';

@Injectable()
export class ProductImagesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProductImageDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    return this.prisma.productImage.create({ data });
  }

  findAll() {
    return this.prisma.productImage.findMany({ include: { product: true } });
  }

  async findOne(id: string) {
    const image = await this.prisma.productImage.findUnique({
      where: { id },
      include: { product: true },
    });
    if (!image) throw new NotFoundException('Product image not found');
    return image;
  }

  async update(id: string, data: UpdateProductImageDto) {
    const image = await this.prisma.productImage.findUnique({ where: { id } });
    if (!image) throw new NotFoundException('Product image not found');

    return this.prisma.productImage.update({ where: { id }, data });
  }

  async remove(id: string) {
    const image = await this.prisma.productImage.findUnique({ where: { id } });
    if (!image) throw new NotFoundException('Product image not found');

    return this.prisma.productImage.delete({ where: { id } });
  }
}
