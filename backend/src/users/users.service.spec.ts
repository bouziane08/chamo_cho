// src/users/users.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // 🟢 إنشاء مستخدم جديد
  async create(createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    return this.prisma.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
      },
    });
  }

  // 🟢 كل المستخدمين
  async findAll() {
    return this.prisma.user.findMany();
  }

  // 🟢 مستخدم واحد
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  // 🟢 تحديث بيانات
  async update(id: string, updateUserDto: UpdateUserDto) {
    const data: Partial<UpdateUserDto> = { ...updateUserDto };
    if (updateUserDto.password) {
      data.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // 🟢 تحديث صورة البروفايل
  async updateProfileImage(id: string, imageUrl: string) {
    return this.prisma.user.update({
      where: { id },
      data: { profileImage: imageUrl },
    });
  }

  // 🟢 حذف مستخدم
  async remove(id: string) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}
