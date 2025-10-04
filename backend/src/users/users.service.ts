import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // 🔹 Helper للتأكد من وجود المستخدم
  private async ensureUserExists(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException(`User with ID ${id} not found`);
    return user;
  }

  // 🟢 إنشاء مستخدم جديد مع تشفير كلمة السر
  async create(createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    return this.prisma.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  // 🟢 يجيب كل المستخدمين بدون كلمة السر
  findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  // 🟢 يجيب مستخدم واحد بدون كلمة السر
  async findOne(id: string) {
    const user = await this.ensureUserExists(id);
    const { password: _password, ...rest } = user;
    void _password;
    return rest;
  }

  // 🟢 تحديث بيانات المستخدم (مسموح فقط بالحقل المحدد في DTO)
  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.ensureUserExists(id);
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  // 🟢 تحديث صورة البروفايل
  async updateProfileImage(id: string, fileUrl: string) {
    await this.ensureUserExists(id);
    return this.prisma.user.update({
      where: { id },
      data: { profileImage: fileUrl },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        role: true,
        profileImage: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  // 🟢 حذف مستخدم
  async remove(id: string) {
    await this.ensureUserExists(id);
    return this.prisma.user.delete({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
  }
}
