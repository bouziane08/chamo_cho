import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCategoryTranslationDto } from './dto/create-category-translation.dto';
import { UpdateCategoryTranslationDto } from './dto/update-category-translation.dto';

@Injectable()
export class CategoryTranslationsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateCategoryTranslationDto) {
    const category = await this.prisma.category.findUnique({
      where: { id: data.categoryId },
    });
    if (!category) throw new NotFoundException('Category not found');

    return this.prisma.categoryTranslation.create({ data });
  }

  findAll() {
    return this.prisma.categoryTranslation.findMany({
      include: { category: true },
    });
  }

  async findOne(id: string) {
    const translation = await this.prisma.categoryTranslation.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!translation)
      throw new NotFoundException('Category translation not found');
    return translation;
  }

  async update(id: string, data: UpdateCategoryTranslationDto) {
    const translation = await this.prisma.categoryTranslation.findUnique({
      where: { id },
    });
    if (!translation)
      throw new NotFoundException('Category translation not found');

    return this.prisma.categoryTranslation.update({ where: { id }, data });
  }

  async remove(id: string) {
    const translation = await this.prisma.categoryTranslation.findUnique({
      where: { id },
    });
    if (!translation)
      throw new NotFoundException('Category translation not found');

    return this.prisma.categoryTranslation.delete({ where: { id } });
  }
}
