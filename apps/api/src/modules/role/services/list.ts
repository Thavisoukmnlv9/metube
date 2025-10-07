import drizzleDb from '@metube/db';
import { roles } from '../entities';
import { eq, isNull, sql } from 'drizzle-orm';
import { user } from '../../user/entities';

export const listRoles = async () => {
  return (
    await drizzleDb
      .select({
        id: roles.id,
        name: roles.name,
        description: roles.description,
        permissions: roles.permissions,
        usedCount: sql<number>`COUNT(${user.id})`.mapWith(Number).as('usedCount'),
      })
      .from(roles)
      .leftJoin(user, eq(user.roleId, roles.id))
      .groupBy(roles.id)
      .where(isNull(roles.deletedAt))
  ).map((val) => ({ ...val, permissions: val.permissions ? val.permissions.split(',') : [] }));
};
