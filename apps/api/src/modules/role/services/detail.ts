import drizzleDb from '@metube/db';
import { roles } from '../entities';
import { eq } from 'drizzle-orm';

export const detailRole = async (id: string) => {
  const role = await drizzleDb.query.roles.findFirst({
    where: eq(roles.id, id),
  });

  if (!role) {
    throw new Error('Role not found');
  }

  return role;
};
