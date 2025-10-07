import drizzleDb from '@metube/db';
import { eq } from 'drizzle-orm';
import { user } from '../entities';
import { IGetEditUserResponse } from '@metube/dto';

export async function getEditUser(id: string): Promise<IGetEditUserResponse> {
  const result = await drizzleDb.query.user.findFirst({
    columns: {
      id: true,
      name: true,
      image: true,
      username: true,
      email: true,
    },
    with: {
      profiles: {
        columns: {
          gender: true,
          dob: true,
          country: true,
          bio: true,
          links: true,
        },
      },
    },
    where: eq(user.id, id),
  });

  if (!result) {
    throw new Error('User not found');
  }

  return {
    id: result.id,
    name: result.name,
    image: result.image,
    username: result.username,
    email: result.email,
    gender: result.profiles?.gender ?? null,
    dob: result.profiles?.dob,
    country: result.profiles?.country ?? null,
    bio: result.profiles?.bio ?? null,
    links: result.profiles?.links ?? null,
  };
}
