import { StaffDto } from '@metube/dto';
import { ensureUnique } from '../../../common/ensure-data';
import { user } from '../../user/entities';
import drizzleDb from '@metube/db';
import { hashPassword } from '../../../lib/auth';
import { randomUUIDv7 } from 'bun';
import { account } from '../../auth/entities';
import { z } from 'zod';

type InputType = Omit<z.infer<typeof StaffDto>, 'imageFile' | 'confirmPassword'>;

export const createStaff = async (input: InputType) => {
  await ensureUnique({
    column: user.email,
    table: user,
    value: input.email,
  });

  try {
    const hashedPassword = await hashPassword(input.password);

    const userId = randomUUIDv7();
    const accountId = randomUUIDv7();

    return await drizzleDb.transaction(async (tx) => {
      await tx.insert(user).values({
        id: userId,
        name: input.name,
        image: input.imageUrl,
        email: input.email,
        emailVerified: true,
        banned: !input.isActive,
        role: 'staff',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        roleId: input.adminRoles,
      });

      await tx.insert(account).values({
        id: accountId,
        accountId: userId,
        userId,
        providerId: 'credential',
        password: hashedPassword,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      return { success: true, userId };
    });
  } catch (error) {
    console.error(error);

    throw error;
  }
};
