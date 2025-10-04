// src/users/users.controller.ts
import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Body,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import express from 'express';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // 🟢 تسجيل مستخدم جديد (Sign Up)
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // 🟢 فقط الادمن يجيب كل المستخدمين
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get()
  @Roles(Role.ADMIN)
  findAll() {
    return this.usersService.findAll();
  }

  // 🟢 فقط الادمن يجيب مستخدم بالـ id
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Get(':id')
  @Roles(Role.ADMIN)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  // 🟢 المستخدم يعدل بروفايله بنفسه
  @UseGuards(JwtAuthGuard)
  @Patch('me')
  updateProfile(
    @Req() req: express.Request,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    const user = req.user as { id: string };
    return this.usersService.update(user.id, updateUserDto);
  }

  // 🟢 رفع صورة بروفايل
  @UseGuards(JwtAuthGuard)
  @Post('me/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/profile',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  uploadProfileImage(
    @UploadedFile() file: Express.Multer.File,
    @Req() req: express.Request,
  ) {
    const user = req.user as { id: string };
    const fullUrl = `/uploads/profile/${file.filename}`;
    return this.usersService.updateProfileImage(user.id, fullUrl);
  }

  // 🟢 فقط الادمن يقدر يحذف مستخدم
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
