
import { Global, Module } from '@nestjs/common';
import { UserModule } from '../user/user.module.js';
import { PermissionsGuard } from './guards/permissions.guard.js';

@Global()
@Module({
  imports: [UserModule],
  providers: [PermissionsGuard],
  exports: [PermissionsGuard],
})
export class CommonModule {}
