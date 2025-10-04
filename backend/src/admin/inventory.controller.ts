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

@Controller('admin/inventory')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminInventoryController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.inventory.findMany({
      include: {
        product: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.inventory.findUnique({
      where: { id },
      include: {
        product: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.InventoryUncheckedCreateInput) {
    return this.prisma.inventory.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.InventoryUncheckedUpdateInput,
  ) {
    return this.prisma.inventory.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.inventory.delete({
      where: { id },
    });
  }
}
