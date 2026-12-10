
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity.js';
import { CreateUserDto } from './dto/create-user-dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { AssignRoleDto } from './dto/assign-role.dto.js';

import { Role } from '../roles/entities/role.entity.js';
import { UserRole } from '../roles/entities/user_roles.entity.js';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,

    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
  ) {}

  // Mencari user berdasarkan email
  async findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  // Menampilkan semua user
  async findAll() {
    return this.userRepository.find({
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  // Menampilkan user berdasarkan ID
  async findOne(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    return user;
  }

  // Menambahkan user
  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.findByEmail(
      createUserDto.email,
    );

    if (existingUser) {
      throw new ConflictException('Email sudah digunakan');
    }

    const user = this.userRepository.create(createUserDto);

    await this.userRepository.save(user);

    return {
      message: 'User berhasil ditambahkan',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  // Mengubah user
  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    if (updateUserDto.email) {
      const existingUser = await this.findByEmail(
        updateUserDto.email,
      );

      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Email sudah digunakan');
      }
    }

    Object.assign(user, updateUserDto);

    await this.userRepository.save(user);

    return {
      message: 'User berhasil diperbarui',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  // Menghapus user
  async remove(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }

    await this.userRepository.remove(user);

    return {
      message: 'User berhasil dihapus',
    };
  }

  // Melihat role milik user
  async findRoles(userId: string) {
    await this.findOne(userId);

    return this.userRoleRepository.find({
      where: { userId },
      relations: { role: true },
    });
  }

  // Menetapkan role kepada user
  async assignRole(
    userId: string,
    assignRoleDto: AssignRoleDto,
  ) {
    await this.findOne(userId);

    const role = await this.roleRepository.findOne({
      where: { id: assignRoleDto.roleId },
    });

    if (!role) {
      throw new NotFoundException('Role tidak ditemukan');
    }

    const existing = await this.userRoleRepository.findOne({
      where: {
        userId,
        roleId: assignRoleDto.roleId,
      },
    });

    if (existing) {
      throw new ConflictException(
        'Role sudah diberikan kepada user',
      );
    }

    const userRole = this.userRoleRepository.create({
      userId,
      roleId: assignRoleDto.roleId,
    });

    return this.userRoleRepository.save(userRole);
  }

  // Menghapus role dari user
  async removeRole(userId: string, roleId: string) {
    await this.findOne(userId);

    const existing = await this.userRoleRepository.findOne({
      where: { userId, roleId },
    });

    if (!existing) {
      throw new NotFoundException(
        'Relasi user dan role tidak ditemukan',
      );
    }

    await this.userRoleRepository.remove(existing);

    return {
      message: 'Role berhasil dihapus dari user',
    };
  }

  // Mengambil permission user melalui role yang dimiliki
  async findUserPermissions(userId: string): Promise<UserRole[]> {
    return this.userRoleRepository.find({
      where: { userId },
      relations: {
        role: {
          permissions: {
            permission: true,
          },
        },
      },
    });
  }
}
