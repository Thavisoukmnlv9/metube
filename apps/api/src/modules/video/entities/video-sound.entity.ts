import { pgTable, varchar, timestamp, integer, uuid, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { videos } from './video.entity';

export const videoSound = pgTable(
  'video_sound',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'cascade' }),
    soundUrl: varchar('sound_url', { length: 500 }).notNull(),
    title: varchar('title', { length: 255 }),
    artist: varchar('artist', { length: 255 }),
    durationSeconds: integer('duration_seconds').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    videoIdx: index('video_sound_video_idx').on(table.videoId),
  }),
);

export const videoSoundRelations = relations(videoSound, ({ one }) => ({
  video: one(videos, {
    fields: [videoSound.videoId],
    references: [videos.id],
  }),
}));

export type VideoSound = typeof videoSound.$inferSelect;
export type VideoSoundInsert = typeof videoSound.$inferInsert;
