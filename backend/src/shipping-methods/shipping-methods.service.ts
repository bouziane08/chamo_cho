import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateShippingMethodDto } from './dto/create-shipping-method.dto';
import { UpdateShippingMethodDto } from './dto/update-shipping-method.dto';

@Injectable()
export class ShippingMethodsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateShippingMethodDto) {
    return this.prisma.shippingMethod.create({ data });
  }

  findAll() {
    return this.prisma.shippingMethod.findMany();
  }

  async findOne(id: string) {
    const method = await this.prisma.shippingMethod.findUnique({
      where: { id },
    });
    if (!method) throw new NotFoundException('Shipping method not found');
    return method;
  }

  async update(id: string, data: UpdateShippingMethodDto) {
    const method = await this.prisma.shippingMethod.findUnique({
      where: { id },
    });
    if (!method) throw new NotFoundException('Shipping method not found');

    return this.prisma.shippingMethod.update({ where: { id }, data });
  }

  async remove(id: string) {
    const method = await this.prisma.shippingMethod.findUnique({
      where: { id },
    });
    if (!method) throw new NotFoundException('Shipping method not found');

    return this.prisma.shippingMethod.delete({ where: { id } });
  }
}
