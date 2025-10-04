// src/cart/cart.controller.ts
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  addItem(@Body() dto: CreateCartDto) {
    return this.cartService.addItem(dto.userId, dto);
  }

  @Get(':userId')
  getItems(@Param('userId', ParseUUIDPipe) userId: string) {
    return this.cartService.getCartItems(userId);
  }

  @Patch(':userId/:productId')
  updateItem(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Param('productId') productId: string,
    @Body() dto: UpdateCartDto,
  ) {
    return this.cartService.updateItem(userId, productId, dto);
  }

  @Delete(':userId/:productId')
  removeItem(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Param('productId') productId: string,
  ) {
    return this.cartService.removeItem(userId, productId);
  }
}
