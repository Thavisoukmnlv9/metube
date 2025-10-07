import drizzleDb from '@metube/db';
import { user } from '../../user/entities';
import { eq } from 'drizzle-orm';

export const detailStaff = async (id: string) => {
  const staff = await drizzleDb.query.user.findFirst({
    columns: {
      id: true,
      name: true,
      email: true,
      image: true,
      banned: true,
      lastActiveAt: true,
    },
    where: eq(user.id, id),
    with: {
      role: {
        columns: {
          id: true,
          name: true,
          permissions: true,
        },
      },
    },
  });

  if (!staff) {
    throw new Error('Staff not found');
  }

  const { banned, ...rest } = staff;

  return { ...rest, isActive: !banned };
};
