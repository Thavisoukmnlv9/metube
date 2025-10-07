import { pgTable, integer, uuid } from 'drizzle-orm/pg-core';
import { videos } from './video.entity';
import { relations } from 'drizzle-orm';

export const videoStats = pgTable('video_stats', {
  id: uuid('id').defaultRandom().primaryKey(),
  videoId: uuid('video_id')
    .notNull()
    .references(() => videos.id, { onDelete: 'cascade' }),
  viewCount: integer('view_count').notNull().default(0),
  shareCount: integer('share_count').notNull().default(0),
  likeCount: integer('like_count').notNull().default(0),
  commentCount: integer('comment_count').notNull().default(0),
  dislikeCount: integer('dislike_count').notNull().default(0),
});

export const videoStatsRelations = relations(videoStats, ({ one }) => ({
  video: one(videos, {
    fields: [videoStats.videoId],
    references: [videos.id],
  }),
}));
