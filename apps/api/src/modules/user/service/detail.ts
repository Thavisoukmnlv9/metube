import drizzleDb from '@metube/db';
import { user } from '../entities';
import { eq } from 'drizzle-orm';

export const userDetail = async (id: string) => {
  const [result] = await drizzleDb
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      banned: user.banned,
      banExpires: user.banExpires,
      joined: user.createdAt,
      lastActive: user.lastActiveAt,
    })
    .from(user)
    .where(eq(user.id, id));

  const { banExpires, banned, ...data } = result;

  // TODO: implement channels video subscribers
  return {
    ...data,
    status: banned || !!banExpires ? 'banned' : 'active',
    channelCount: 3,
    videos: 0,
    subscribers: 0,
    channels: [
      {
        id: '1',
        image: '',
        name: 'Tech Insights',
        subscribers: 8200,
        status: 'active',
      },
      {
        id: '2',
        image: '',
        name: 'Gaming Adventures',
        subscribers: 3500,
        status: 'active',
      },
      {
        id: '',
        image: '',
        name: 'Daily Vlogs',
        subscribers: 800,
        status: 'active',
      },
    ],
  };
};
