
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PermissionsService } from './permissions.service.js';
import { PermissionsController } from './permissions.controller.js';
import { RolePermissionsController } from './role-permissions.controller.js';

import { Permission } from './entities/permissions.entity.js';
import { RolePermission } from './entities/role_permissions.entity.js';
import { Role } from '../roles/entities/role.entity.js';

import { UserModule } from '../user/user.module.js';
import { PermissionsGuard } from '../common/guards/permissions.guard.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Permission,
      RolePermission,
      Role,
    ]),
    UserModule,
  ],
  providers: [
    PermissionsService,
    PermissionsGuard,
  ],
  controllers: [
    PermissionsController,
    RolePermissionsController,
  ],
  exports: [
    PermissionsService,
    TypeOrmModule,
  ],
})
export class PermissionsModule {}
