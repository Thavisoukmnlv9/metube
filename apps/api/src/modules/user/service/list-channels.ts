import drizzleDb from '@metube/db';
import { channels } from '../../channel/entities';
import { eq } from 'drizzle-orm';
import { channelMembers } from '../../channel-member/entities';

export async function listChannelsByUserId(userId: string) {
  // TODO: test data
  const results = await drizzleDb
    .selectDistinctOn([channels.id], {
      id: channels.id,
      name: channels.channel,
      image: channels.channelImage,
      status: channels.status,
      createdAt: channels.createdAt,
    })
    .from(channelMembers)
    .innerJoin(channels, eq(channelMembers.channelId, channels.id))
    .where(eq(channelMembers.userId, userId));

  return results.map((val) => ({ ...val, subscribers: 0, videos: 0 }));
}
