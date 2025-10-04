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
import { Role } from '@prisma/client';

interface CreateProductDto {
  name: string;
  description?: string;
  price: number;
  stock: number;
  currencyId: string;
}

interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
  currencyId?: string;
}

@Controller('admin/products')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminProductsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.product.findMany();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.product.findUnique({
      where: { id },
    });
  }

  @Post()
  create(@Body() data: CreateProductDto) {
    return this.prisma.product.create({
      data,
    });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: UpdateProductDto) {
    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.product.delete({
      where: { id },
    });
  }
}
