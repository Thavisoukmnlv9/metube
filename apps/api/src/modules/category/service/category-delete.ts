import { eq, sql } from 'drizzle-orm';
import db from '@metube/db';
import { IDeleteCategorySchemaDto } from '@metube/dto';
import { categories } from '../entities/category.entity';
import { videos } from '../../video/entities';

export const deleteCategory = async (options: IDeleteCategorySchemaDto) => {
  const { id, action, reassign } = options;

  return await db.transaction(async (tx) => {
    if (action === 'REASSIGN') {
      if (!reassign) throw new Error('Reassign ID is required for REASSIGN action.');

      // Count number of videos currently in the category being deleted
      const videoCountResult = await tx
        .select({ count: sql<number>`count(*)` })
        .from(videos)
        .where(eq(videos.categoryId, id));
      const videoCount = Number(videoCountResult[0]?.count || 0);

      // Update those videos to the new category
      await tx.update(videos).set({ categoryId: reassign }).where(eq(videos.categoryId, id));

      // Increase the video count of the reassigned category
      await tx
        .update(categories)
        .set({ videoCount: sql`${categories.videoCount} + ${videoCount}` })
        .where(eq(categories.id, reassign));
    }

    if (action === 'UNCATEGORIZED') {
      const UNCATEGORIZED_ID = 'your-uncategorized-category-id';
      await tx
        .update(videos)
        .set({ categoryId: UNCATEGORIZED_ID })
        .where(eq(videos.categoryId, id));
      // Optionally update videoCount of Uncategorized if needed (similar logic)
    }

    if (action === 'DELETE') {
      await tx.update(videos).set({ categoryId: null }).where(eq(videos.categoryId, id));
    }

    const [deleted] = await tx
      .update(categories)
      .set({ deletedAt: new Date(), videoCount: 0 })
      .where(eq(categories.id, id))
      .returning();
    return deleted;
  });
};
