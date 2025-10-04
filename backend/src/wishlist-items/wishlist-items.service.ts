import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateWishlistItemDto } from './dto/create-wishlist-item.dto';
import { UpdateWishlistItemDto } from './dto/update-wishlist-item.dto';

@Injectable()
export class WishlistItemsService {
  constructor(private prisma: PrismaService) {}

  // إضافة عنصر جديد للمفضلة
  async create(data: CreateWishlistItemDto) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id: data.wishlistId },
    });
    if (!wishlist) throw new NotFoundException('Wishlist not found');

    // تحقق إذا كان المنتج موجود مسبقًا
    const existingItem = await this.prisma.wishlistItem.findFirst({
      where: { wishlistId: data.wishlistId, productId: data.productId },
    });

    if (existingItem) return existingItem;

    return this.prisma.wishlistItem.create({ data });
  }

  async findAll() {
    return this.prisma.wishlistItem.findMany({ include: { product: true } });
  }

  async findOne(id: string) {
    const item = await this.prisma.wishlistItem.findUnique({
      where: { id },
      include: { product: true },
    });
    if (!item) throw new NotFoundException('Wishlist item not found');
    return item;
  }

  async update(id: string, data: UpdateWishlistItemDto) {
    const item = await this.prisma.wishlistItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Wishlist item not found');

    return this.prisma.wishlistItem.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.wishlistItem.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Wishlist item not found');

    return this.prisma.wishlistItem.delete({ where: { id } });
  }
}
