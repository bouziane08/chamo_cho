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

@Controller('admin/coupons')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminCouponsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.coupon.findMany();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.coupon.findUnique({
      where: { id },
    });
  }

  @Post()
  create(@Body() data: Prisma.CouponUncheckedCreateInput) {
    return this.prisma.coupon.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.CouponUncheckedUpdateInput,
  ) {
    return this.prisma.coupon.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.coupon.delete({
      where: { id },
    });
  }
}
