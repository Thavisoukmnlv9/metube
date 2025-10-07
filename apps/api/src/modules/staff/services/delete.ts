import drizzleDb from '@metube/db';
import { user } from '../../user/entities';
import { eq } from 'drizzle-orm';

export const deleteStaff = async (id: string) => {
  try {
    await drizzleDb.update(user).set({ deletedAt: new Date() }).where(eq(user.id, id));
  } catch (error) {
    console.error(error);

    throw error;
  }
};
