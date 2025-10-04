// my-backend/src/users/entities/user.entity.ts
import { Expose, Exclude } from 'class-transformer';

export class UserEntity {
  id: string;
  name: string;
  username?: string | null;
  email: string;
  role: string;
  profileImage?: string | null;
  createdAt: Date;
  updatedAt: Date;

  @Exclude()
  password?: string;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }

  @Expose()
  get avatarUrl(): string | null {
    if (!this.profileImage) return null;
    return this.profileImage;
  }
}
