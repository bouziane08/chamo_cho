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

@Controller('admin/reviews')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminReviewsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.review.findMany({
      include: {
        user: true,
        product: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.review.findUnique({
      where: { id },
      include: {
        user: true,
        product: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.ReviewUncheckedCreateInput) {
    return this.prisma.review.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.ReviewUncheckedUpdateInput,
  ) {
    return this.prisma.review.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.review.delete({
      where: { id },
    });
  }
}
