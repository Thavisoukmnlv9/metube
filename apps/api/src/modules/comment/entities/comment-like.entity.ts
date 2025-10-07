import { boolean, pgTable, text, uuid } from 'drizzle-orm/pg-core';
import { comments } from './comment.entity';

import { relations } from 'drizzle-orm';

import { user } from '../../user/entities';

export const commentLikes = pgTable('comment_likes', {
  id: uuid('id').primaryKey().defaultRandom(),
  commentId: uuid('comment_id')
    .notNull()
    .references(() => comments.id, { onDelete: 'set null' }),
  userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
  isLike: boolean('is_like').notNull(),
});

export const commentLikesRelation = relations(commentLikes, ({ one }) => ({
  comment: one(comments, {
    fields: [commentLikes.commentId],
    references: [comments.id],
  }),
  user: one(user, {
    fields: [commentLikes.userId],
    references: [user.id],
  }),
}));

export type ICommentLikes = typeof commentLikes.$inferSelect;
