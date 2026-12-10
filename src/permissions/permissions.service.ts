
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';

import { Permission } from './entities/permissions.entity.js';
import { RolePermission } from './entities/role_permissions.entity.js';
import { Role } from '../roles/entities/role.entity.js';

import { AssignPermissionDto } from '../roles/dto/assign-permission.dto.js';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,

    @InjectRepository(RolePermission)
    private readonly rolePermissionRepository: Repository<RolePermission>,
  ) {}

  // Mengambil seluruh permission
  findAll(): Promise<Permission[]> {
    return this.permissionRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  // Mencari permission berdasarkan ID
  async findById(id: string): Promise<Permission> {
    const permission = await this.permissionRepository.findOneBy({ id });

    if (!permission) {
      throw new NotFoundException(`Permission ${id} tidak ditemukan`);
    }

    return permission;
  }

  // Membuat permission baru
  async create(dto: CreatePermissionDto): Promise<Permission> {
    const existingPermission = await this.permissionRepository.findOne({
      where: { name: dto.name },
      withDeleted: true,
    });

    if (existingPermission) {
      throw new ConflictException(`Permission ${dto.name} sudah ada`);
    }

    return this.permissionRepository.save(
      this.permissionRepository.create({
        name: dto.name,
        description: dto.description,
        isActive: dto.isActive,
      }),
    );
  }

  // Memperbarui permission
  async update(id: string, dto: UpdatePermissionDto): Promise<Permission> {
    const permission = await this.findById(id);

    if (dto.name && dto.name !== permission.name) {
      const existingPermission = await this.permissionRepository.findOne({
        where: { name: dto.name },
        withDeleted: true,
      });

      if (existingPermission) {
        throw new ConflictException(`Permission ${dto.name} sudah ada`);
      }
    }

    return this.permissionRepository.save(
      this.permissionRepository.merge(permission, dto),
    );
  }

  // Menghapus permission secara soft-delete
  async remove(
    id: string,
  ): Promise<{ message: string; deletedId: string }> {
    await this.findById(id);
    await this.permissionRepository.softDelete(id);

    return {
      message: `Permission ${id} berhasil dihapus`,
      deletedId: id,
    };
  }

  // Melihat seluruh permission milik suatu role
  async findByRole(roleId: string): Promise<Permission[]> {
    const role = await this.roleRepository.findOneBy({ id: roleId });

    if (!role) {
      throw new NotFoundException(`Role ${roleId} tidak ditemukan`);
    }

    const rolePermissions = await this.rolePermissionRepository.find({
      where: { roleId },
      relations: { permission: true },
    });

    return rolePermissions
      .map((item) => item.permission)
      .filter((permission) => permission !== null);
  }

  // Menetapkan permission kepada role
  async assignToRole(
    roleId: string,
    dto: AssignPermissionDto,
  ): Promise<RolePermission> {
    const role = await this.roleRepository.findOneBy({ id: roleId });

    if (!role) {
      throw new NotFoundException(`Role ${roleId} tidak ditemukan`);
    }

    await this.findById(dto.permissionId);

    const existing = await this.rolePermissionRepository.findOneBy({
      roleId,
      permissionId: dto.permissionId,
    });

    if (existing) {
      throw new ConflictException(
        'Permission sudah ditetapkan kepada role ini',
      );
    }

    return this.rolePermissionRepository.save(
      this.rolePermissionRepository.create({
        roleId,
        permissionId: dto.permissionId,
      }),
    );
  }

  // Menghapus permission dari role
  async removeFromRole(
    roleId: string,
    permissionId: string,
  ): Promise<{ message: string }> {
    const existing = await this.rolePermissionRepository.findOneBy({
      roleId,
      permissionId,
    });

    if (!existing) {
      throw new NotFoundException(
        'Permission tidak ditemukan pada role tersebut',
      );
    }

    await this.rolePermissionRepository.delete({
      roleId,
      permissionId,
    });

    return {
      message: 'Permission berhasil dihapus dari role',
    };
  }
}
