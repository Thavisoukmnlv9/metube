import { pgTable, timestamp, uuid, primaryKey } from 'drizzle-orm/pg-core';

import { relations } from 'drizzle-orm';
import { hashtags } from '../../hashtag/entities';
import { videos } from './video.entity';

export const videoToHashtag = pgTable(
  'video_to_hashtag',
  {
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'cascade' }),
    hashtagId: uuid('hashtag_id')
      .notNull()
      .references(() => hashtags.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.videoId, table.hashtagId] }),
  }),
);

export const videoToHashtagRelations = relations(videoToHashtag, ({ one }) => ({
  video: one(videos, {
    fields: [videoToHashtag.videoId],
    references: [videos.id],
  }),
  hashtag: one(hashtags, {
    fields: [videoToHashtag.hashtagId],
    references: [hashtags.id],
  }),
}));
