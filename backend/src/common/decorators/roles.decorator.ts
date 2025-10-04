// my-backend/src/common/decorators/roles.decorator.ts
import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

// المفتاح اللي نستخدمه داخل الـ Guard
export const ROLES_KEY = 'roles';

// ديكوريتور نستعمله في الكنترولر
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
