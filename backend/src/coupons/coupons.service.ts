import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';

@Injectable()
export class CouponsService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateCouponDto) {
    return this.prisma.coupon.create({ data });
  }

  findAll() {
    return this.prisma.coupon.findMany();
  }

  findOne(id: string) {
    return this.prisma.coupon.findUnique({ where: { id } });
  }

  update(id: string, data: UpdateCouponDto) {
    return this.prisma.coupon.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.coupon.delete({ where: { id } });
  }
}
