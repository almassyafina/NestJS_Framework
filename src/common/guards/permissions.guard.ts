
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

import { PERMISSIONS_KEY } from '../decorators/permissions.decorator.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';

import { UserService } from '../../user/user.service.js';
import type { Permission } from '../../permissions/entities/permissions.entity.js';
import { AuthenticatedUser } from '../../auth/jwt.strategy.js';

export function parsePermissionName(name: string): {
  subject: string;
  action: string;
  scope?: string;
} | null {
  const parts = name.split('.');

  if (parts.length < 2) {
    return null;
  }

  const [subject, action, scope] = parts;

  if (!subject || !action) {
    return null;
  }

  return { subject, action, scope };
}

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly usersService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Melewati pemeriksaan jika endpoint bersifat public
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [
        context.getHandler(),
        context.getClass(),
      ],
    );

    if (isPublic === true) {
      return true;
    }

    // Mengambil permission yang dibutuhkan endpoint
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [
        context.getHandler(),
        context.getClass(),
      ],
    );

    if (!requiredPermissions?.length) {
      return true;
    }

    // Mengambil user yang sudah terautentikasi
    const request = context
      .switchToHttp()
      .getRequest<{ user?: AuthenticatedUser }>();

    const currentUser = request.user;

    if (!currentUser?.id) {
      throw new ForbiddenException('User tidak ditemukan');
    }

    // Mengambil permission user berdasarkan role
    const userRoles = await this.usersService.findUserPermissions(
      currentUser.id,
    );

    // Mengumpulkan seluruh permission dari semua role user
    const permissions: Permission[] = userRoles.flatMap(
      (userRole) =>
        userRole.role?.permissions
          ?.map((rolePermission) => rolePermission.permission)
          .filter(
            (permission): permission is Permission =>
              Boolean(permission),
          ) ?? [],
    );

    // Mengubah nama permission menjadi subject, action, dan scope
    const grantedPermissions = permissions
      .map((permission) => parsePermissionName(permission.name))
      .filter(
        (parsed): parsed is NonNullable<typeof parsed> =>
          parsed !== null,
      );

    // Memeriksa apakah user memiliki semua permission yang dibutuhkan
    const hasAllPermissions = requiredPermissions.every(
      (requiredName) => {
        const required = parsePermissionName(requiredName);

        if (!required) {
          return false;
        }

        return grantedPermissions.some(
          (granted) =>
            (
              granted.subject === required.subject ||
              granted.subject === 'all' ||
              granted.subject === '*'
            ) &&
            (
              granted.action === required.action ||
              granted.action === 'manage' ||
              granted.action === '*'
            ),
        );
      },
    );

    // Menolak akses jika permission tidak dimiliki
    if (!hasAllPermissions) {
      throw new ForbiddenException(
        'Anda tidak memiliki permission untuk melakukan aksi ini',
      );
    }

    return true;
  }
}
