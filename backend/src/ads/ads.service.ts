import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateAdDto } from './dto/create-ad.dto';
import { UpdateAdDto } from './dto/update-ad.dto';

@Injectable()
export class AdsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateAdDto) {
    // تحقق من وجود المنتج إذا تم تحديد productId
    if (data.productId) {
      const product = await this.prisma.product.findUnique({
        where: { id: data.productId },
      });
      if (!product) throw new NotFoundException('Product not found');
    }

    // تحقق من وجود المستخدم إذا تم تحديد userId
    if (data.userId) {
      const user = await this.prisma.user.findUnique({
        where: { id: data.userId },
      });
      if (!user) throw new NotFoundException('User not found');
    }

    return this.prisma.ad.create({ data });
  }

  findAll() {
    return this.prisma.ad.findMany({ include: { product: true, user: true } });
  }

  async findOne(id: string) {
    const ad = await this.prisma.ad.findUnique({
      where: { id },
      include: { product: true, user: true },
    });
    if (!ad) throw new NotFoundException('Ad not found');
    return ad;
  }

  async update(id: string, data: UpdateAdDto) {
    const ad = await this.prisma.ad.findUnique({ where: { id } });
    if (!ad) throw new NotFoundException('Ad not found');

    return this.prisma.ad.update({ where: { id }, data });
  }

  async remove(id: string) {
    const ad = await this.prisma.ad.findUnique({ where: { id } });
    if (!ad) throw new NotFoundException('Ad not found');

    return this.prisma.ad.delete({ where: { id } });
  }
}
