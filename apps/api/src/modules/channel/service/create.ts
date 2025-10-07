import db from '@metube/db';
import { Transaction } from '@type';
import { IChannelDto, ICreateChannelMemberDto, ICreateChannelWithAccountDto } from '@metube/dto';
import { channelKeyword, channels, channelStatus, channelVerified } from '../entities';
import { ensureUnique } from '../../../common/ensure-data';
import { eq } from 'drizzle-orm';
import { ITransaction } from '../../user/service/shared';
import { channelMembers } from '../../channel-member/entities';
import { hashtags } from '../../hashtag/entities';

export const createChannel = async (data: ICreateChannelWithAccountDto) => {
  try {
    await ensureUnique({
      table: channelMembers,
      column: channelMembers.channelId,
      value: data.userId,
      where: eq(channelMembers.type, 'OWNER'),
    });

    return await db.transaction(async (tx) => {
      const newChannel = await insertChannel(tx, data);
      await tx.insert(channelStatus).values({
        channelId: newChannel.id,
        status: data.status,
      });
      await tx
        .insert(channelVerified)
        .values({ channelId: newChannel.id, verified: data.verified });
      await insertChannelMember({ tx, channelId: newChannel.id, userId: data.userId });
      await resolveAndInsertHashtags(tx, data.keywords, newChannel.id);
      return newChannel;
    });
  } catch (error: any) {
    throw new Error(`Failed to create channel: ${error.message}`);
  }
};

const resolveAndInsertHashtags = async (
  tx: Transaction,
  keywords: string[] | undefined,
  channelId: string,
) => {
  if (!keywords) return;
  const keywordIds = await Promise.all(keywords.map((name) => resolveHashtagId(tx, name)));
  const values = keywordIds.map((keywordId) => ({
    channelId,
    keywordId,
  }));
  await tx.insert(channelKeyword).values(values);
};
const resolveHashtagId = async (tx: Transaction, hashtagName: string): Promise<string> => {
  const name = hashtagName.trim().toLowerCase();
  const existing = await tx.select().from(hashtags).where(eq(hashtags.name, name)).limit(1);
  if (existing.length > 0) {
    return existing[0].id;
  }
  const inserted = await tx.insert(hashtags).values({ name }).returning({ id: hashtags.id });
  return inserted[0].id;
};

const insertChannel = async (
  tx: Transaction,
  { channelName = '', emailContactInfo = '', description = '' }: IChannelDto,
) => {
  const channelData = {
    channel: channelName.toLowerCase().replace(/\s+/g, '-'),
    channelName,
    emailContactInfo,
    description,
  };
  const [channel] = await tx.insert(channels).values(channelData).returning();

  return channel;
};

const insertChannelMember = async ({
  tx,
  userId,
  channelId,
}: {
  tx: ITransaction;
  userId: string;
  channelId: string;
}) => {
  const accountData = {
    channelId,
    userId,
    type: 'OWNER' as const,
    isClient: false,
  };

  await tx.insert(channelMembers).values(accountData);
};
export const createChannelAccount = async (data: ICreateChannelMemberDto) => {
  const { channelId, userId, type = 'EDITOR', isClient = true } = data;
  const result = await db
    .insert(channelMembers)
    .values({
      channelId: channelId as string,
      userId: userId as string,
      type,
      isClient,
    })
    .onConflictDoNothing({
      target: [channelMembers.userId, channelMembers.channelId],
    })
    .returning();
  return result[0];
};
