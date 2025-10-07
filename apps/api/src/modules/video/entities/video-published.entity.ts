import { pgTable, timestamp, uuid, boolean, index } from 'drizzle-orm/pg-core';
import { videos } from './video.entity';
import { relations } from 'drizzle-orm';

export const videoPublished = pgTable(
  'video_published_status',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'cascade' }),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    status: boolean('status').notNull().default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    videoPublishedAtIdx: index('video_published_at_idx').on(table.publishedAt),
  }),
);

export const videoPublishedRelations = relations(videoPublished, ({ one }) => ({
  video: one(videos, {
    fields: [videoPublished.videoId],
    references: [videos.id],
  }),
}));
