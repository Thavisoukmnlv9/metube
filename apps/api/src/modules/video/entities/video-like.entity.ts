import { pgTable, timestamp, uuid, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { profiles } from '../../profile/entities';
import { videos } from './video.entity';

export const videoLike = pgTable(
  'video_like',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    profileId: uuid('profile_id')
      .notNull()
      .references(() => profiles.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    videoIdx: index('video_like_video_idx').on(table.videoId),
  }),
);

export const videoDislike = pgTable(
  'video_dislike',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    profileId: uuid('profile_id')
      .notNull()
      .references(() => profiles.id, { onDelete: 'cascade' }),
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'restrict' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    videoIdx: index('video_dislike_video_idx').on(table.videoId),
  }),
);

export const videoLikeRelations = relations(videoLike, ({ one }) => ({
  video: one(videos, {
    fields: [videoLike.videoId],
    references: [videos.id],
  }),
  profile: one(profiles, {
    fields: [videoLike.profileId],
    references: [profiles.id],
  }),
}));

export const videoDislikeRelations = relations(videoDislike, ({ one }) => ({
  video: one(videos, {
    fields: [videoDislike.videoId],
    references: [videos.id],
  }),
  profile: one(profiles, {
    fields: [videoDislike.profileId],
    references: [profiles.id],
  }),
}));

export type VideoLike = typeof videoLike.$inferSelect;
export type VideoLikeInsert = typeof videoLike.$inferInsert;
export type VideoDislike = typeof videoDislike.$inferSelect;
export type VideoDislikeInsert = typeof videoDislike.$inferInsert;
