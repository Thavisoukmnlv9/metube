import { StaffDto } from '@metube/dto';
import { ensureUnique } from '../../../common/ensure-data';
import { user } from '../../user/entities';
import drizzleDb from '@metube/db';
import { hashPassword } from '../../../lib/auth';
import { account } from '../../auth/entities';
import { z } from 'zod';
import { eq, not } from 'drizzle-orm';

type InputType = Partial<Omit<z.infer<typeof StaffDto>, 'imageFile' | 'confirmPassword'>> & {
  id: string;
};

export const updateStaff = async (input: InputType) => {
  if (input.email) {
    await ensureUnique({
      column: user.email,
      table: user,
      value: input.email,
      where: input.id ? not(eq(user.id, input.id)) : undefined,
    });
  }

  try {
    return await drizzleDb.transaction(async (tx) => {
      await tx
        .update(user)
        .set({
          name: input.name,
          image: input.imageUrl,
          email: input.email,
          banned: !input.isActive,
          updatedAt: new Date().toISOString(),
          roleId: input.adminRoles,
        })
        .where(eq(user.id, input.id));

      if (input.password) {
        await tx
          .update(account)
          .set({
            password: await hashPassword(input.password),
            updatedAt: new Date().toISOString(),
          })
          .where(eq(account.userId, input.id));
      }

      // TODO: add role uuid
      // if (input.adminRoles) {
      //   await tx.insert(adminUser).values({
      //     id: randomUUIDv7(),
      //     userId,
      //     roleId: input.adminRoles,
      //     assignedBy: userId,
      //     assignedAt: new Date(),
      //   });
      // }

      return { success: true };
    });
  } catch (error) {
    console.error(error);

    throw error;
  }
};
