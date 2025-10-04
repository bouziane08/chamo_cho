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

@Controller('admin/product-tags')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminProductTagsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.productTag.findMany({
      include: {
        product: true,
        tag: true,
      },
    });
  }

  @Get(':productId/:tagId')
  findOne(
    @Param('productId') productId: string,
    @Param('tagId') tagId: string,
  ) {
    return this.prisma.productTag.findUnique({
      where: {
        productId_tagId: {
          productId,
          tagId,
        },
      },
      include: {
        product: true,
        tag: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.ProductTagUncheckedCreateInput) {
    return this.prisma.productTag.create({
      data,
    });
  }

  @Patch(':productId/:tagId')
  update(
    @Param('productId') productId: string,
    @Param('tagId') tagId: string,
    @Body() data: Prisma.ProductTagUncheckedUpdateInput,
  ) {
    return this.prisma.productTag.update({
      where: {
        productId_tagId: {
          productId,
          tagId,
        },
      },
      data,
    });
  }

  @Delete(':productId/:tagId')
  remove(@Param('productId') productId: string, @Param('tagId') tagId: string) {
    return this.prisma.productTag.delete({
      where: {
        productId_tagId: {
          productId,
          tagId,
        },
      },
    });
  }
}
