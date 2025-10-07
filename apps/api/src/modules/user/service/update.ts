import drizzleDb from '@metube/db';
import { validateUniqueFields } from './shared';
import { hashPassword } from '../../../lib/auth';
import { user } from '../entities';
import { profiles } from '../../profile/entities';
import { account } from '../../auth/entities';
import { z } from 'zod';
import { updateUserSchema } from '../routes/trpc';
import { eq } from 'drizzle-orm';

export async function updateUser(data: z.infer<typeof updateUserSchema>) {
  try {
    await validateUniqueFields(data, data.id);

    return await drizzleDb.transaction(async (tx) => {
      await tx
        .update(user)
        .set({
          name: data.name,
          username: data.username,
          email: data.email,
          image: data.imageUrl,
          updatedAt: new Date().toISOString(),
        })
        .where(eq(user.id, data.id));

      await tx
        .update(profiles)
        .set({
          gender: data.gender,
          dob: data.dob,
          country: data.country,
          bio: data.bio,
          links: data.links?.map((_) => _.link),
        })
        .where(eq(profiles.userId, data.id));

      await tx.update(account).set({
        password: data.password ? await hashPassword(data.password) : undefined,
        updatedAt: new Date().toISOString(),
      });

      return { success: true };
    });
  } catch (error) {
    console.error(error);

    throw error;
  }
}
