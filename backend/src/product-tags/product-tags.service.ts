import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductTagDto } from './dto/create-product-tag.dto';
import { UpdateProductTagDto } from './dto/update-product-tag.dto';

@Injectable()
export class ProductTagsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProductTagDto) {
    const product = await this.prisma.product.findUnique({
      where: { id: data.productId },
    });
    if (!product) throw new NotFoundException('Product not found');

    const tag = await this.prisma.tag.findUnique({ where: { id: data.tagId } });
    if (!tag) throw new NotFoundException('Tag not found');

    return this.prisma.productTag.create({ data });
  }

  findAll() {
    return this.prisma.productTag.findMany({
      include: { product: true, tag: true },
    });
  }

  async findOne(productId: string, tagId: string) {
    const link = await this.prisma.productTag.findUnique({
      where: { productId_tagId: { productId, tagId } },
      include: { product: true, tag: true },
    });
    if (!link) throw new NotFoundException('Product-Tag relation not found');
    return link;
  }

  async update(productId: string, tagId: string, data: UpdateProductTagDto) {
    const link = await this.prisma.productTag.findUnique({
      where: { productId_tagId: { productId, tagId } },
    });
    if (!link) throw new NotFoundException('Product-Tag relation not found');

    return this.prisma.productTag.update({
      where: { productId_tagId: { productId, tagId } },
      data,
    });
  }

  async remove(productId: string, tagId: string) {
    const link = await this.prisma.productTag.findUnique({
      where: { productId_tagId: { productId, tagId } },
    });
    if (!link) throw new NotFoundException('Product-Tag relation not found');

    return this.prisma.productTag.delete({
      where: { productId_tagId: { productId, tagId } },
    });
  }
}
