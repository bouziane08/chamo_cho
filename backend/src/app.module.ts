// src/app.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';

// الوحدات الأساسية
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { CategoriesModule } from './categories/categories.module';
import { ProductTranslationsModule } from './product-translations/product-translations.module';
import { ProductImagesModule } from './product-images/product-images.module';
import { ReviewsModule } from './reviews/reviews.module';
import { CartModule } from './cart/cart.module';
import { CartItemsModule } from './cart-items/cart-items.module';
import { WishlistModule } from './wishlist/wishlist.module';
import { WishlistItemsModule } from './wishlist-items/wishlist-items.module';
import { OrdersModule } from './orders/orders.module';
import { OrderItemsModule } from './order-items/order-items.module';
import { PaymentsModule } from './payments/payments.module';
import { ShippingMethodsModule } from './shipping-methods/shipping-methods.module';
import { SupportTicketsModule } from './support-tickets/support-tickets.module';
import { AddressesModule } from './addresses/addresses.module';
import { CouponsModule } from './coupons/coupons.module';
import { TagsModule } from './tags/tags.module';
import { ProductTagsModule } from './product-tags/product-tags.module';
import { InventoryModule } from './inventory/inventory.module';
import { VariantsModule } from './variants/variants.module';
import { ActivityLogsModule } from './activity-logs/activity-logs.module';
import { AdsModule } from './ads/ads.module';
import { CategoryTranslationsModule } from './category-translations/category-translations.module';
import { AdminModule } from './admin/admin.module';
import { AuthModule } from './auth/auth.module';

// إضافة AppController و AppService
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    ProductsModule,
    CategoriesModule,
    ProductTranslationsModule,
    ProductImagesModule,
    ReviewsModule,
    CartModule,
    CartItemsModule,
    WishlistModule,
    WishlistItemsModule,
    OrdersModule,
    OrderItemsModule,
    PaymentsModule,
    ShippingMethodsModule,
    SupportTicketsModule,
    AddressesModule,
    CouponsModule,
    TagsModule,
    ProductTagsModule,
    InventoryModule,
    VariantsModule,
    ActivityLogsModule,
    AdsModule,
    CategoryTranslationsModule,
    AdminModule,
    AuthModule,
    NotificationsModule,
  ],
  controllers: [AppController], // ✅ سجل AppController هنا
  providers: [AppService],
})
export class AppModule {}
