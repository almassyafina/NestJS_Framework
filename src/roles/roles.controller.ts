
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

import { AssignPermissionDto } from './dto/assign-permission.dto.js';
import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';

import { RolesService } from './roles.service.js';

import { PermissionsGuard } from '../common/guards/permissions.guard.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RequirePermissions } from '../common/decorators/permissions.decorator.js';

@ApiTags('Roles')
@ApiBearerAuth()
@Controller('roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('role.manage')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // Menampilkan semua role
  @Get()
  @ApiOperation({ summary: 'Menampilkan semua role' })
  findAll() {
    return this.rolesService.findAll();
  }

  // Menampilkan detail role berdasarkan ID
  @Get(':id')
  @ApiOperation({ summary: 'Menampilkan detail role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.rolesService.findById(id);
  }

  // Membuat role baru
  @Post()
  @ApiOperation({ summary: 'Membuat role baru' })
  create(@Body() dto: CreateRoleDto) {
    return this.rolesService.create(dto);
  }

  // Memperbarui seluruh data role
  @Put(':id')
  @ApiOperation({ summary: 'Memperbarui role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.rolesService.update(id, dto);
  }

  // Memperbarui sebagian data role
  @Patch(':id')
  @ApiOperation({ summary: 'Memperbarui sebagian data role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  patch(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.rolesService.update(id, dto);
  }

  // Menghapus role
  @Delete(':id')
  @ApiOperation({ summary: 'Menghapus role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.rolesService.remove(id);
  }

  // Melihat user yang memiliki role
  @Get(':id/users')
  @ApiOperation({ summary: 'Menampilkan user berdasarkan role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  getUsers(@Param('id', ParseUUIDPipe) id: string) {
    return this.rolesService.getUsers(id);
  }

  // Menetapkan role kepada user
  @Post(':id/users/:userId')
  @ApiOperation({ summary: 'Menetapkan role kepada user' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  @ApiParam({ name: 'userId', description: 'UUID user' })
  assignUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('userId', ParseUUIDPipe) userId: string,
  ) {
    return this.rolesService.assignUser(id, userId);
  }

  // Menghapus role dari user
  @Delete(':id/users/:userId')
  @ApiOperation({ summary: 'Menghapus role dari user' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  @ApiParam({ name: 'userId', description: 'UUID user' })
  removeUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('userId', ParseUUIDPipe) userId: string,
  ) {
    return this.rolesService.removeUser(id, userId);
  }

  // Melihat permission yang dimiliki role
  @Get(':id/permissions')
  @ApiOperation({ summary: 'Menampilkan permission berdasarkan role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  getPermissions(@Param('id', ParseUUIDPipe) id: string) {
    return this.rolesService.getPermissions(id);
  }

  // Menetapkan permission kepada role melalui body
  @Post(':id/permissions')
  @ApiOperation({ summary: 'Menetapkan permission kepada role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  assignPermissionByBody(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignPermissionDto,
  ) {
    return this.rolesService.assignPermission(id, dto.permissionId);
  }

  // Menetapkan permission kepada role melalui URL
  @Post(':id/permissions/:permissionId')
  @ApiOperation({ summary: 'Menetapkan permission melalui URL' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  @ApiParam({ name: 'permissionId', description: 'UUID permission' })
  assignPermission(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('permissionId', ParseUUIDPipe) permissionId: string,
  ) {
    return this.rolesService.assignPermission(id, permissionId);
  }

  // Menghapus permission dari role
  @Delete(':id/permissions/:permissionId')
  @ApiOperation({ summary: 'Menghapus permission dari role' })
  @ApiParam({ name: 'id', description: 'UUID role' })
  @ApiParam({ name: 'permissionId', description: 'UUID permission' })
  removePermission(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('permissionId', ParseUUIDPipe) permissionId: string,
  ) {
    return this.rolesService.removePermission(id, permissionId);
  }
}
