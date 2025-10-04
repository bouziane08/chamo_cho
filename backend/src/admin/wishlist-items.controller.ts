import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RolesGuard } from './auth/roles.guard';
import { Roles } from './auth/roles.decorator';
import { Role, Prisma } from '@prisma/client';

@Controller('admin/wishlist-items')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminWishlistItemsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.wishlistItem.findMany({
      include: {
        wishlist: true,
        product: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.wishlistItem.findUnique({
      where: { id },
      include: {
        wishlist: true,
        product: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.WishlistItemUncheckedCreateInput) {
    return this.prisma.wishlistItem.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.WishlistItemUncheckedUpdateInput,
  ) {
    return this.prisma.wishlistItem.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.wishlistItem.delete({
      where: { id },
    });
  }
}
