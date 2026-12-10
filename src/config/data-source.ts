import { config } from 'dotenv';
import { DataSource } from 'typeorm';

import { Role } from '../roles/entities/role.entity.js';
import { UserRole } from '../roles/entities/user_roles.entity.js';
import { Permission } from '../permissions/entities/permissions.entity.js';
import { RolePermission } from '../permissions/entities/role_permissions.entity.js';
import { User } from '../user/entities/user.entity.js';

config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || '',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || '',

  entities: [
    Role,
    UserRole,
    Permission,
    RolePermission,
    User,
  ],

  migrations: ['dist/migrations/*.js'],

  synchronize: false,
});