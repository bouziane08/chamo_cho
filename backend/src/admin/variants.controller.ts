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

@Controller('admin/variants')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminVariantsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.variant.findMany({
      include: {
        product: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.variant.findUnique({
      where: { id },
      include: {
        product: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.VariantUncheckedCreateInput) {
    return this.prisma.variant.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.VariantUncheckedUpdateInput,
  ) {
    return this.prisma.variant.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.variant.delete({
      where: { id },
    });
  }
}
