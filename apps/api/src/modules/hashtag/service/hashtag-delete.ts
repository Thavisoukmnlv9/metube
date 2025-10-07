import { IDeleteHashtagDto } from '@metube/dto';
import db from '@metube/db';
import { hashtags } from '../entities';
import { eq } from 'drizzle-orm';



export const deleteHashtag = async (data: IDeleteHashtagDto) => {
  try {
    const result = await db
      .delete(hashtags)
      .where(eq(hashtags.id, data.id))
      .returning();
    return result[0];
  } catch (error) {
    throw new Error('Failed to delete hashtag');
  }
};
