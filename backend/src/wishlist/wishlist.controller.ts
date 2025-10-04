import { Controller, Get, Param, Delete } from '@nestjs/common';
import { WishlistService } from './wishlist.service';

@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  // جلب مفضلة مستخدم
  @Get(':userId')
  getWishlist(@Param('userId') userId: string) {
    return this.wishlistService.findOne(userId);
  }

  // حذف المفضلة بالكامل
  @Delete(':userId')
  removeWishlist(@Param('userId') userId: string) {
    return this.wishlistService.remove(userId);
  }
}
