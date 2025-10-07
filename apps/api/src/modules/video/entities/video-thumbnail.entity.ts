import {
  pgTable,
  uuid,
  varchar,
  text,
  bigint,
  timestamp,
  pgEnum,
  index,
} from 'drizzle-orm/pg-core';
import { videos } from './video.entity';
import { relations } from 'drizzle-orm';

export const storageTypeEnum = pgEnum('storage_type', ['S3', 'FTP', 'LOCAL']);
export const statusEnum = pgEnum('status', ['ACTIVE', 'INACTIVE']);

export const videoThumbnails = pgTable(
  'video_thumbnails',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    videoId: uuid('video_id').references(() => videos.id, { onDelete: 'cascade' }),
    fileName: varchar('file_name', { length: 255 }),
    storageType: storageTypeEnum('storage_type'),
    storagePath: text('storage_path'),
    key: varchar('key', { length: 1024 }),
    bucket: varchar('bucket', { length: 255 }),
    mimeType: varchar('mime_type', { length: 100 }),
    sizeBytes: bigint('size_bytes', { mode: 'number' }),
    status: statusEnum('status'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    videoIdx: index('video_thumbnail_video_idx').on(table.videoId),
  }),
);

export const videoThumbnailsRelations = relations(videoThumbnails, ({ one }) => ({
  video: one(videos, {
    fields: [videoThumbnails.videoId],
    references: [videos.id],
  }),
}));
