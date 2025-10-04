import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

@Injectable()
export class TagsService {
  constructor(private prisma: PrismaService) {}

  // إنشاء وسم جديد
  async create(data: CreateTagDto) {
    // تحقق إذا كان الاسم موجود مسبقًا
    const existing = await this.prisma.tag.findUnique({
      where: { name: data.name },
    });
    if (existing) return existing;

    return this.prisma.tag.create({ data });
  }

  // جلب كل الوسوم
  findAll() {
    return this.prisma.tag.findMany({ include: { products: true } });
  }

  // جلب وسم واحد
  async findOne(id: string) {
    const tag = await this.prisma.tag.findUnique({
      where: { id },
      include: { products: true },
    });
    if (!tag) throw new NotFoundException('Tag not found');
    return tag;
  }

  // تحديث وسم
  async update(id: string, data: UpdateTagDto) {
    const tag = await this.prisma.tag.findUnique({ where: { id } });
    if (!tag) throw new NotFoundException('Tag not found');

    return this.prisma.tag.update({ where: { id }, data });
  }

  // حذف وسم
  async remove(id: string) {
    const tag = await this.prisma.tag.findUnique({ where: { id } });
    if (!tag) throw new NotFoundException('Tag not found');

    return this.prisma.tag.delete({ where: { id } });
  }
}
