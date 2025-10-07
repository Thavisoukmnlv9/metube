import drizzleDb from '@metube/db';
import { randomUUIDv7 } from 'bun';
import { validateUniqueFields } from './shared';
import { hashPassword } from '../../../lib/auth';
import { user } from '../entities';
import { profiles } from '../../profile/entities';
import { account } from '../../auth/entities';
import { z } from 'zod';
import { createUserSchema } from '../routes/trpc';

export async function createUser(data: z.infer<typeof createUserSchema>) {
  try {
    await validateUniqueFields(data);

    const hashedPassword = await hashPassword(data.password);

    const userId = randomUUIDv7();
    const accountId = randomUUIDv7();

    return await drizzleDb.transaction(async (tx) => {
      await tx.insert(user).values({
        id: userId,
        name: data.name,
        username: data.username,
        email: data.email,
        image: data.imageUrl,
        emailVerified: true,
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      await tx.insert(profiles).values({
        userId,
        gender: data.gender,
        dob: data.dob,
        country: data.country,
        bio: data.bio,
        links: data.links.map((_) => _.link),
      });

      await tx.insert(account).values({
        id: accountId,
        accountId: userId,
        providerId: 'credential',
        userId,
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
}
