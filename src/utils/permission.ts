import type { Permission } from '../constants/permissions';

type RolePermission = Permission | 'own';

const ROLES = {
  admin: [
    'view:comments',
    'create:comments',
    'update:comments',
    'delete:comments',
  ],
  moderator: ['view:comments', 'create:comments'],
  user: ['view:comments', 'create:comments', 'own'],
  viewer: ['view:comments'],
  editor: ['update:comments', 'view:comments'],
} as const satisfies Record<string, readonly RolePermission[]>;

export type Role = keyof typeof ROLES;

export type PermissionUser = {
  id: string;
  name: string;
  role: Role;
};

export const isRole = (value: unknown): value is Role =>
  typeof value === 'string' &&
  Object.prototype.hasOwnProperty.call(ROLES, value);

export const isPermissionUser = (value: unknown): value is PermissionUser =>
  typeof value === 'object' &&
  value !== null &&
  'name' in value &&
  typeof value.name === 'string' &&
  'role' in value &&
  isRole(value.role);

export const hasPermission = (
  user: PermissionUser | undefined,
  permission: Permission
) => {
  if (!user) return false;

  const permissions: readonly RolePermission[] = ROLES[user.role];
  return permissions.includes(permission);
};
