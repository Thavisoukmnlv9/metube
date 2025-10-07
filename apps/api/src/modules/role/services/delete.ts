import drizzleDb from '@metube/db';
import { roles } from '../entities';
import { eq } from 'drizzle-orm';

export const deleteRole = async (id: string) => {
  try {
    await drizzleDb
      .update(roles)
      .set({
        deletedAt: new Date(),
      })
      .where(eq(roles.id, id));
    return { success: true };
  } catch (error) {
    console.error(error);
    throw error;
  }
};
