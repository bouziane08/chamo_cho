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

@Controller('admin/category-translations')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminCategoryTranslationsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.categoryTranslation.findMany({
      include: {
        category: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.categoryTranslation.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.CategoryTranslationUncheckedCreateInput) {
    return this.prisma.categoryTranslation.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.CategoryTranslationUncheckedUpdateInput,
  ) {
    return this.prisma.categoryTranslation.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.categoryTranslation.delete({
      where: { id },
    });
  }
}
