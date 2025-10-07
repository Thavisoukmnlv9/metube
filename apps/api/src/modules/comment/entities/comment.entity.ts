import { foreignKey, integer, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

import { videos } from '../../video/entities';
import { relations } from 'drizzle-orm';
import { channels } from '../../channel/entities';
import { user } from '../../user/entities';

export const commentStatusEnum = pgEnum('statusComment', [
  'PENDING',
  'APPROVED',
  'FLAGGED',
  'SPAM',
  'BANNED',
]);
export const comments = pgTable(
  'comments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    content: text('content').notNull(),
    userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
    videoId: uuid('video_id').references(() => videos.id, { onDelete: 'set null' }),
    parentId: uuid('parent_id'),
    commentCount: integer('comment_total').default(0),
    likeCount: integer('like').default(0),
    disLikeCount: integer('dis_like').default(0),
    flags: integer().default(0),
    status: commentStatusEnum().default('PENDING'),
    reason: text('reason'),
    notes: text('notes'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at')
      .defaultNow()
      .$onUpdate(() => new Date()),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => [
    foreignKey({
      columns: [table.parentId],
      foreignColumns: [table.id],
      name: 'comments_parent_id_fk',
    }),
  ],
);

export const commentsRelation = relations(comments, ({ one }) => ({
  user: one(channels, {
    fields: [comments.userId],
    references: [channels.id],
  }),
  video: one(videos, { fields: [comments.videoId], references: [videos.id] }),
  reply: one(comments, {
    fields: [comments.parentId],
    references: [comments.id],
  }),
}));

export type IComment = typeof comments.$inferSelect;
