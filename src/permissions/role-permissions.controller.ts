
import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

import { PermissionsService } from './permissions.service.js';
import { AssignPermissionDto } from '../roles/dto/assign-permission.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { PermissionsGuard } from '../common/guards/permissions.guard.js';
import { RequirePermissions } from '../common/decorators/permissions.decorator.js';

@ApiTags('Role Permissions')
@Controller('roles/:roleId/permissions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('permission.manage')
export class RolePermissionsController {
  constructor(
    private readonly permissionsService: PermissionsService,
  ) {}

  // Melihat permission milik role
  @Get()
  @ApiOperation({ summary: 'Melihat permission berdasarkan role' })
  @ApiParam({ name: 'roleId', description: 'ID role' })
  findByRole(
    @Param('roleId', ParseUUIDPipe) roleId: string,
  ) {
    return this.permissionsService.findByRole(roleId);
  }

  // Menetapkan permission kepada role
  @Post()
  @ApiOperation({ summary: 'Menetapkan permission kepada role' })
  @ApiParam({ name: 'roleId', description: 'ID role' })
  assign(
    @Param('roleId', ParseUUIDPipe) roleId: string,
    @Body() assignPermissionDto: AssignPermissionDto,
  ) {
    return this.permissionsService.assignToRole(
      roleId,
      assignPermissionDto,
    );
  }

  // Menghapus permission dari role
  @Delete(':permissionId')
  @ApiOperation({ summary: 'Menghapus permission dari role' })
  @ApiParam({ name: 'roleId', description: 'ID role' })
  @ApiParam({ name: 'permissionId', description: 'ID permission' })
  remove(
    @Param('roleId', ParseUUIDPipe) roleId: string,
    @Param('permissionId', ParseUUIDPipe) permissionId: string,
  ) {
    return this.permissionsService.removeFromRole(
      roleId,
      permissionId,
    );
  }
}
