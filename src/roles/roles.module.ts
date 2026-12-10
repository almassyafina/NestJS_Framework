
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RolesService } from './roles.service.js';
import { RolesController } from './roles.controller.js';

import { Role } from './entities/role.entity.js';
import { UserRole } from './entities/user_roles.entity.js';

import { RolePermission } from '../permissions/entities/role_permissions.entity.js';
import { User } from '../user/entities/user.entity.js';
import { Permission } from '../permissions/entities/permissions.entity.js';

import { UserModule } from '../user/user.module.js';
import { PermissionsGuard } from '../common/guards/permissions.guard.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Role,
      UserRole,
      RolePermission,
      User,
      Permission,
    ]),
    UserModule,
  ],
  providers: [
    RolesService,
    PermissionsGuard,
  ],
  controllers: [RolesController],
  exports: [RolesService, TypeOrmModule],
})
export class RolesModule {}
