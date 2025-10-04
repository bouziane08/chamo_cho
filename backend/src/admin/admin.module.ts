import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';

// استيراد جميع Controllers التي أنشأناها
import { AdminUsersController } from './users.controller';
import { AdminProductsController } from './products.controller';
import { AdminCategoriesController } from './categories.controller';
import { AdminProductTranslationsController } from './product-translations.controller';
import { AdminProductImagesController } from './product-images.controller';
import { AdminReviewsController } from './reviews.controller';
import { AdminCartController } from './cart.controller';
import { AdminCartItemsController } from './cart-items.controller';
import { AdminWishlistController } from './wishlist.controller';
import { AdminWishlistItemsController } from './wishlist-items.controller';
import { AdminOrdersController } from './orders.controller';
import { AdminOrderItemsController } from './order-items.controller';
import { AdminPaymentsController } from './payments.controller';
import { AdminShippingMethodsController } from './shipping-methods.controller';
import { AdminSupportTicketsController } from './support-tickets.controller';
import { AdminAddressesController } from './addresses.controller';
import { AdminCouponsController } from './coupons.controller';
import { AdminTagsController } from './tags.controller';
import { AdminProductTagsController } from './product-tags.controller';
import { AdminInventoryController } from './inventory.controller';
import { AdminVariantsController } from './variants.controller';
import { AdminActivityLogsController } from './activity-logs.controller';
import { AdminAdsController } from './ads.controller';
import { AdminCategoryTranslationsController } from './category-translations.controller';

@Module({
  imports: [PrismaModule],
  controllers: [
    AdminUsersController,
    AdminProductsController,
    AdminCategoriesController,
    AdminProductTranslationsController,
    AdminProductImagesController,
    AdminReviewsController,
    AdminCartController,
    AdminCartItemsController,
    AdminWishlistController,
    AdminWishlistItemsController,
    AdminOrdersController,
    AdminOrderItemsController,
    AdminPaymentsController,
    AdminShippingMethodsController,
    AdminSupportTicketsController,
    AdminAddressesController,
    AdminCouponsController,
    AdminTagsController,
    AdminProductTagsController,
    AdminInventoryController,
    AdminVariantsController,
    AdminActivityLogsController,
    AdminAdsController,
    AdminCategoryTranslationsController,
  ],
})
export class AdminModule {}
