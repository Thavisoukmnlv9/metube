import drizzleDb from '@metube/db';
import { user } from '../entities';
import { eq } from 'drizzle-orm';

export const unbanUser = async (id: string) => {
  try {
    await drizzleDb
      .update(user)
      .set({
        banned: false,
        banNote: '',
        banReason: null,
        banExpires: null,
      })
      .where(eq(user.id, id));
  } catch (error) {
    console.error(error);

    throw error;
  }
};
