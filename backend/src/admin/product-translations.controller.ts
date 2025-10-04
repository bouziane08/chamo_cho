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

@Controller('admin/product-translations')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminProductTranslationsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.productTranslation.findMany({
      include: { product: true },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.productTranslation.findUnique({
      where: { id },
      include: { product: true },
    });
  }

  @Post()
  create(@Body() data: Prisma.ProductTranslationUncheckedCreateInput) {
    return this.prisma.productTranslation.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.ProductTranslationUncheckedUpdateInput,
  ) {
    return this.prisma.productTranslation.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.productTranslation.delete({
      where: { id },
    });
  }
}
