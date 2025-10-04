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

@Controller('admin/ads')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminAdsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.ad.findMany({
      include: {
        product: true,
        user: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.ad.findUnique({
      where: { id },
      include: {
        product: true,
        user: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.AdUncheckedCreateInput) {
    return this.prisma.ad.create({
      data,
    });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: Prisma.AdUncheckedUpdateInput) {
    return this.prisma.ad.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.ad.delete({
      where: { id },
    });
  }
}
