import { ICreateHashtagDto } from '@metube/dto';
import db from '@metube/db';
import { hashtags } from '../entities';

export const createHashtag = async (data: ICreateHashtagDto) => {
  try {
    const result = await db.insert(hashtags).values({
      name: data.name,
      isFeatured: data.isFeatured,
      manuallySetTrending: data.manuallySetTrending,
      status: data.status,
    }).returning();
    return result[0];
  } catch (error) {
    throw new Error('Failed to create hashtag');
  }
};
