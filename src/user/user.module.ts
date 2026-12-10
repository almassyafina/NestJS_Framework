
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './entities/user.entity.js';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';

import { Role } from '../roles/entities/role.entity.js';
import { UserRole } from '../roles/entities/user_roles.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role, UserRole]),
  ],
  providers: [UserService],
  controllers: [UserController],
  exports: [UserService, TypeOrmModule],
})
export class UserModule {}
