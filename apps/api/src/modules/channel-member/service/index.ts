import { ICreateChannelMemberDto, IUpdateChannelMemberDto } from '@metube/dto';
import { channelMembers, IChannelMembers } from '../entities';
import drizzleDb from '@metube/db';
import { ensureUnique } from '../../../common/ensure-data';
import { eq } from 'drizzle-orm';

export const createChannelMember = async (
  data: ICreateChannelMemberDto,
): Promise<IChannelMembers> => {
  try {
    if (data.type === 'OWNER') {
      await ensureUnique({
        table: channelMembers,
        column: channelMembers.channelId,
        value: data.userId,
        where: eq(channelMembers.type, 'OWNER'),
      });
    }

    const [channelMember] = await drizzleDb.insert(channelMembers).values(data).returning();

    return channelMember;
  } catch (error) {
    console.error('Failed to create channel Member:', error);
    throw new Error('Unable to create channel Member');
  }
};

export const updateChannelMember = async (
  id: string,
  data: IUpdateChannelMemberDto,
): Promise<IChannelMembers> => {
  try {
    if (data.type === 'OWNER') {
      throw new Error('Updating to OWNER type is not allowed');
    }

    const [channelMember] = await drizzleDb
      .update(channelMembers)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(channelMembers.id, id))
      .returning();
    if (!channelMember) throw new Error('channelMember not found');
    return channelMember;
  } catch (error) {
    console.error('Failed to update channel Member:', error);
    throw new Error('Unable to update channel Member');
  }
};

export const deleteChannel = async (id: string) => {
  try {
    const [channelMember] = await drizzleDb
      .delete(channelMembers)
      .where(eq(channelMembers.id, id))
      .returning();
    if (!channelMember) throw new Error('channelMember not found');
    return channelMember;
  } catch (error) {
    console.error('Failed to update channel Member:', error);
    throw new Error('Unable to update channel Member');
  }
};

export const getByChannelId = async (id: string) => {
  try {
    const channelMember = await drizzleDb.query.channelMembers.findMany({
      where: eq(channelMembers.channelId, id),
      with: {
        user: true,
      },
      columns: { type: true },
    });
    return channelMember;
  } catch (error) {
    console.error('Failed to update channel Member:', error);
    throw new Error('Unable to update channel Member');
  }
};
