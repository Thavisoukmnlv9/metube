import db from '@metube/db';
import { eq } from 'drizzle-orm';
import { channels } from '../entities';
import { IChannelDto } from '@metube/dto';

export const updateChannel = async (channelId: string, data: Partial<IChannelDto>) => {
  try {
    const updateData = filterDefinedFields<IChannelDto>(data);
    const updated = await db
      .update(channels)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(channels.id, channelId))
      .returning();
    if (updated.length === 0) {
      throw new Error('Channel not found or nothing to update');
    }
    return updated[0];
  } catch (error: any) {
    throw new Error(`Failed to update channel: ${error.message}`);
  }
};

const filterDefinedFields = <T extends Record<string, any>>(data: Partial<T>) => {
  const result: Partial<T> = {};
  for (const key of Object.keys(data)) {
    const value = data[key as keyof T];
    if (value !== undefined) {
      result[key as keyof T] = value;
    }
  }
  return result;
};
