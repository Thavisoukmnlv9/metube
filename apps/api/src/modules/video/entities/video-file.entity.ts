import {
  pgTable,
  varchar,
  timestamp,
  pgEnum,
  uuid,
  bigint,
  index
} from 'drizzle-orm/pg-core';

import { relations } from 'drizzle-orm';
import { videos } from './video.entity';

export const fileQualityEnum = pgEnum('file_quality', [
  '240p',
  '360p',
  '480p',
  '720p',
  '1080p',
  '1440p',
  '2160p',
  '4320p',
]);
export const fileFormatEnum = pgEnum('file_format', [
  'MP4', 'WEBM', 'MKV', 'AVI', 'MOV', 'HLS', 'DASH', 'YOUTUBE', 'VIMEO', 'CUSTOM',
]);

export const videoFile = pgTable(
  'video_file',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'cascade' }),
    fileUrl: varchar('file_url', { length: 500 }).notNull(),
    quality: fileQualityEnum('file_quality'),
    format: fileFormatEnum('file_format').default('MP4'),
    fileName: varchar("file_name", { length: 255 }),
    key: varchar("key", { length: 1024 }),
    bucket: varchar("bucket", { length: 255 }),
        sizeBytes: bigint("size_bytes", { mode: "number" }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),

  },
  (table) => ({
    videoIdx: index('video_file_video_idx').on(table.videoId),
  }),
);

export const videoFileRelations = relations(videoFile, ({ one }) => ({
  video: one(videos, {
    fields: [videoFile.videoId],
    references: [videos.id],
  }),
}));

export type VideoFile = typeof videoFile.$inferSelect;
export type VideoFileInsert = typeof videoFile.$inferInsert;