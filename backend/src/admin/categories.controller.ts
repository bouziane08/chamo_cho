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

interface CreateCategoryDto {
  name: string;
  slug?: string;
  description?: string;
}

interface UpdateCategoryDto {
  name?: string;
  slug?: string;
  description?: string;
}

@Controller('admin/categories')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminCategoriesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.category.findMany({
      include: {
        translations: true,
        products: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.category.findUnique({
      where: { id },
      include: {
        translations: true,
        products: true,
      },
    });
  }

  @Post()
  create(@Body() data: CreateCategoryDto) {
    return this.prisma.category.create({
      data,
    });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: UpdateCategoryDto) {
    return this.prisma.category.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.category.delete({
      where: { id },
    });
  }
}
