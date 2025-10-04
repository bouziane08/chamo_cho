import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateWishlistDto } from './dto/create-wishlist.dto';
import { UpdateWishlistDto } from './dto/update-wishlist.dto';

@Injectable()
export class WishlistService {
  constructor(private prisma: PrismaService) {}

  // إنشاء مفضلة جديدة
  async create(data: CreateWishlistDto) {
    // تحقق إذا كانت المفضلة موجودة بالفعل
    const existing = await this.prisma.wishlist.findUnique({
      where: { userId: data.userId },
    });
    if (existing) return existing;

    return this.prisma.wishlist.create({ data });
  }

  // جلب كل المفضلات (للاستخدام الإداري)
  findAll() {
    return this.prisma.wishlist.findMany({ include: { items: true } });
  }

  // جلب مفضلة مستخدم واحد، وإنشاؤها إذا لم توجد
  async findOne(userId: string) {
    let wishlist = await this.prisma.wishlist.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } },
    });

    if (!wishlist) {
      const newWishlist = await this.prisma.wishlist.create({
        data: { userId },
      });
      wishlist = { ...newWishlist, items: [] }; // ✅ items فارغة
    }

    return wishlist;
  }

  // تحديث المفضلة (اختياري)
  update(userId: string, data: UpdateWishlistDto) {
    return this.prisma.wishlist.update({ where: { userId }, data });
  }

  // حذف المفضلة بالكامل
  remove(userId: string) {
    return this.prisma.wishlist.delete({ where: { userId } });
  }
}
