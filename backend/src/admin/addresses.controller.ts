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

@Controller('admin/addresses')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminAddressesController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.address.findMany({
      include: {
        user: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.address.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.AddressUncheckedCreateInput) {
    return this.prisma.address.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.AddressUncheckedUpdateInput,
  ) {
    return this.prisma.address.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.address.delete({
      where: { id },
    });
  }
}
