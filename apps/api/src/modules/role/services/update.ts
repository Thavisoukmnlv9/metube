import drizzleDb from '@metube/db';
import { roles } from '../entities';
import { eq } from 'drizzle-orm';
import { IUpdateRoleDto } from '@metube/dto';

export const updateRole = async (input: IUpdateRoleDto) => {
  try {
    await drizzleDb
      .update(roles)
      .set({
        name: input.name,
        description: input.description,
        permissions: input.permissions?.join(','),
        updatedAt: new Date(),
      })
      .where(eq(roles.id, input.id));

    return { success: true };
  } catch (error) {
    console.error(error);
    throw error;
  }
};
