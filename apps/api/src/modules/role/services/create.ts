import { ICreateRoleDto } from '@metube/dto';
import drizzleDb from '@metube/db';
import { roles } from '../entities';
import { randomUUIDv7 } from 'bun';

export const createRole = async (input: ICreateRoleDto) => {
  const roleId = randomUUIDv7();

  try {
    await drizzleDb.insert(roles).values({
      id: roleId,
      name: input.name,
      description: input.description,
      permissions: input.permissions.join(','),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return { success: true, roleId };
  } catch (error) {
    console.error(error);
    throw error;
  }
};
