import db from '@metube/db';
import { eq } from 'drizzle-orm';
import { channels } from '../entities';
import { channelMembers } from '../../channel-member/entities';

export const deleteChannel = async (channelId: string) => {
  try {
    const deleted = await db.transaction(async (tx) => {
      const channel = await tx
        .update(channels)
        .set({ deletedAt: new Date() })
        .where(eq(channels.id, channelId))
        .returning();
      await tx.delete(channelMembers).where(eq(channelMembers.channelId, channelId));
      return channel;
    });

    if (deleted.length === 0) {
      throw new Error('Channel not found or already deleted');
    }

    return deleted[0];
  } catch (error: any) {
    throw new Error(`Failed to delete channel: ${error.message}`);
  }
};
