import { ensureExists, ensureUnique } from '../../../common/ensure-data';
import { user, user as users } from '../entities';
import drizzleDb from '@metube/db';
import { eq, not } from 'drizzle-orm';

export type ITransaction = Parameters<Parameters<typeof drizzleDb.transaction>[0]>[0];

export async function validateUniqueFields(
  data: { email?: string; username?: string },
  excludeId?: string,
) {
  if (data.email) {
    await ensureUnique({
      column: users.email,
      table: users,
      value: data.email,
      where: excludeId ? not(eq(users.id, excludeId)) : undefined,
    });
  }
  if (data.username) {
    await ensureUnique({
      column: user.username,
      table: user,
      value: data.username,
      where: excludeId ? not(eq(user.id, excludeId)) : undefined,
    });
  }
}

export async function validateUserExists(id: string) {
  await ensureExists({ column: users.id, table: users, value: id });
}
