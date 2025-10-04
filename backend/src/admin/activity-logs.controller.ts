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

@Controller('admin/activity-logs')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN)
export class AdminActivityLogsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.activityLog.findMany({
      include: {
        user: true,
      },
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.prisma.activityLog.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });
  }

  @Post()
  create(@Body() data: Prisma.ActivityLogUncheckedCreateInput) {
    return this.prisma.activityLog.create({
      data,
    });
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: Prisma.ActivityLogUncheckedUpdateInput,
  ) {
    return this.prisma.activityLog.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.prisma.activityLog.delete({
      where: { id },
    });
  }
}
