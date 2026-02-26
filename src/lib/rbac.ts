import { Role } from '@prisma/client';

const permissions: Record<Role, string[]> = {
  OWNER: ['workspace:manage', 'board:write', 'item:write', 'automation:write'],
  ADMIN: ['board:write', 'item:write', 'automation:write'],
  MEMBER: ['item:write'],
  VIEWER: []
};

export function hasPermission(role: Role, permission: string) {
  return permissions[role].includes(permission);
}
