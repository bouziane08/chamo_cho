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

@Controller('admin/shipping-methods')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminShippingMethodsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.shippingMethod.findMany();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.shippingMethod.findUnique({
      where: { id },
    });
  }

  @Post()
  create(@Body() data: Prisma.ShippingMethodUncheckedCreateInput) {
    return this.prisma.shippingMethod.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.ShippingMethodUncheckedUpdateInput,
  ) {
    return this.prisma.shippingMethod.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.shippingMethod.delete({
      where: { id },
    });
  }
}
