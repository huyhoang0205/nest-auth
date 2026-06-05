import { SetMetadata } from '@nestjs/common';

export type Role = 'user' | 'admin';

export const ROLE_KEY = 'roles';

export const Roles = (...roles: Role[]) => SetMetadata(ROLE_KEY, roles);
