import drizzleDb from '@metube/db';
import { ICreateCommentLikeDto } from '@metube/dto';
import { commentLikes, comments } from '../entities';
import { eq, sql } from 'drizzle-orm';
import { ITransaction } from '../../user/service/shared';

export const likeComment = async (data: ICreateCommentLikeDto) => {
  try {
    const result = await drizzleDb.transaction(async (tx) => {
      const [like] = await tx.insert(commentLikes).values(data).returning();
      await updateCommentReactionCount({
        commentId: data.commentId,
        isLike: data.isLike,
        isUndo: false,
        tx,
      });
      return like;
    });

    return result;
  } catch (error) {
    console.error('Failed to like comment:', error);
    throw new Error('Unable to like comment');
  }
};

export const deleteLikeComment = async (likeId: string) => {
  try {
    const result = await drizzleDb.transaction(async (tx) => {
      const [deletedLike] = await tx
        .delete(commentLikes)
        .where(eq(commentLikes.id, likeId))
        .returning();

      if (!deletedLike) throw new Error('Like not found');

      await updateCommentReactionCount({
        commentId: deletedLike.commentId,
        isLike: deletedLike.isLike,
        isUndo: true,
        tx,
      });

      return deletedLike;
    });

    return result;
  } catch (error) {
    console.error('Failed to delete like:', error);
    throw new Error('Unable to delete like');
  }
};

const updateCommentReactionCount = async ({
  commentId,
  isLike,
  isUndo = false,
  tx,
}: {
  commentId: string;
  isLike: boolean;
  isUndo?: boolean;
  tx: ITransaction;
}) => {
  const column = isLike ? 'likeCount' : 'disLikeCount';
  const fieldToUpdate = isLike ? comments.likeCount : comments.disLikeCount;
  const operator = isUndo ? '-' : '+';

  await tx
    .update(comments)
    .set({ [column]: sql`${fieldToUpdate} ${operator} 1` })
    .where(eq(comments.id, commentId));
};
