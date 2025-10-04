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
import { Roles } from './auth/roles.decorator';
import { RolesGuard } from './auth/roles.guard';
import { Role, Prisma } from '@prisma/client';

@Controller('admin/product-images')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminProductImagesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.productImage.findMany({
      include: { product: true },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.productImage.findUnique({
      where: { id },
      include: { product: true },
    });
  }

  @Post()
  create(@Body() data: Prisma.ProductImageUncheckedCreateInput) {
    return this.prisma.productImage.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.ProductImageUncheckedUpdateInput,
  ) {
    return this.prisma.productImage.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.productImage.delete({
      where: { id },
    });
  }
}
