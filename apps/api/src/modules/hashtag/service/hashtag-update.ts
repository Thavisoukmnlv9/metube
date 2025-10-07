import { IEditHashtagDto } from '@metube/dto';
import db from '@metube/db';
import { hashtags } from '../entities';
import { eq } from 'drizzle-orm';
import { z } from 'zod';


export const editHashtag = async (data: IEditHashtagDto) => {
  try {
    const result = await db
      .update(hashtags)
      .set({
        name: data.name,
        isFeatured: data.isFeatured,
        manuallySetTrending: data.manuallySetTrending,
        status: data.status,
      })
      .where(eq(hashtags.id, data.id))
      .returning();

    return result[0];
  } catch (error) {
    throw new Error('Failed to edit hashtag');
  }
};
