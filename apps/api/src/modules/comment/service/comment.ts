import drizzleDb from '@metube/db';
import { ICreateCommentDto, IUpdateCommentDto } from '@metube/dto';
import { comments } from '../entities';
import { and, eq, gt, inArray, sql } from 'drizzle-orm';
import { ITransaction } from '../../user/service/shared';

const limitTimeComment = 60 * 1000;
const limitLength = 8;

export const createComment = async (data: ICreateCommentDto) => {
  try {
    return await drizzleDb.transaction(async (tx) => {
      await rateLimitCommentCheck({ userId: data.userId, parentId: data.parentId, tx });

      const [newComment] = await tx.insert(comments).values(data).returning();
      if (data.parentId) {
        await tx
          .update(comments)
          .set({ commentCount: sql`${comments.commentCount} + 1` })
          .where(eq(comments.id, data.parentId));
      }

      return newComment;
    });
  } catch (error) {
    console.error('Failed to create comment:', error);
    throw new Error('Unable to create comment');
  }
};

const rateLimitCommentCheck = async ({
  userId,
  parentId,
  tx,
}: {
  userId: string;
  parentId?: string;
  tx: ITransaction;
}) => {
  const timeWindow = new Date(Date.now() - limitTimeComment);

  const recentComments = await tx
    .select({ id: comments.id })
    .from(comments)
    .where(and(eq(comments.userId, userId), gt(comments.createdAt, timeWindow)));

  if (recentComments.length > limitLength) {
    const commentIds = recentComments.map((c) => c.id);

    await tx
      .update(comments)
      .set({ status: 'SPAM', deletedAt: new Date() })
      .where(inArray(comments.id, commentIds));

    if (parentId) {
      await tx
        .update(comments)
        .set({ commentCount: sql`${comments.commentCount} - ${limitLength}` })
        .where(eq(comments.id, parentId));
    }

    throw new Error('You are commenting too frequently. Please wait a moment before trying again.');
  }
};

export const updateComment = async (id: string, data: IUpdateCommentDto) => {
  try {
    const [updated] = await drizzleDb
      .update(comments)
      .set({ ...data, deletedAt: data.status === 'BANNED' ? new Date() : null })
      .where(eq(comments.id, id))
      .returning();

    if (!updated) throw new Error('Comment not found or could not be updated');
    return updated;
  } catch (error) {
    console.error('Failed to update comment:', error);
    throw new Error('Unable to update comment');
  }
};

export const deleteComment = async (ids: string[]) => {
  if (!ids.length) throw new Error('No comment IDs provided for deletion');

  try {
    return await drizzleDb.transaction(async (tx) => {
      const targets = await tx
        .select({ id: comments.id, parentId: comments.parentId })
        .from(comments)
        .where(inArray(comments.id, ids));

      const countMap: Record<string, number> = {};
      for (const { parentId } of targets) {
        if (parentId) countMap[parentId] = (countMap[parentId] || 0) + 1;
      }

      const deleted = await tx
        .update(comments)
        .set({ deletedAt: new Date(), status: 'SPAM' })
        .where(inArray(comments.id, ids))
        .returning();

      for (const [parentId, count] of Object.entries(countMap)) {
        await tx
          .update(comments)
          .set({ commentCount: sql`${comments.commentCount} - ${count}` })
          .where(eq(comments.id, parentId));
      }

      return deleted;
    });
  } catch (error) {
    console.error('Failed to delete comment(s):', error);
    throw new Error('Unable to delete comment(s)');
  }
};

export const updateComments = async (ids: string[], data: IUpdateCommentDto) => {
  if (!ids.length) throw new Error('No comment IDs provided for update');

  try {
    return await drizzleDb.transaction(async (tx) => {
      const countMap: Record<string, number> = {};

      if (data.status === 'SPAM' || data.status === 'BANNED') {
        const targets = await tx
          .select({ id: comments.id, parentId: comments.parentId })
          .from(comments)
          .where(inArray(comments.id, ids));

        for (const { parentId } of targets) {
          if (parentId) countMap[parentId] = (countMap[parentId] || 0) + 1;
        }
      }

      const updated = await tx
        .update(comments)
        .set({ ...data, deletedAt: data.status === 'BANNED' ? new Date() : null })
        .where(inArray(comments.id, ids))
        .returning();

      for (const [parentId, count] of Object.entries(countMap)) {
        await tx
          .update(comments)
          .set({ commentCount: sql`${comments.commentCount} - ${count}` })
          .where(eq(comments.id, parentId));
      }

      return updated;
    });
  } catch (error) {
    console.error('Failed to update comment(s):', error);
    throw new Error('Unable to update comment(s)');
  }
};
