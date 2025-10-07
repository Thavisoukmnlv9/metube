import {
  pgTable,
  varchar,
  timestamp,
  integer,
  pgEnum,
  uuid,
  text,
  index,
} from 'drizzle-orm/pg-core';

import { relations } from 'drizzle-orm';
import { channels } from '../../channel/entities';
import { videoFile } from './video-file.entity';
import { videoSound } from './video-sound.entity';
import { videoDislike, videoLike } from './video-like.entity';
import { videoPublished } from './video-published.entity';
import { videoSettings } from './video-settings.entity';
import { videoStats } from './video-stats.entity';
import { videoToHashtag } from './video-hashtag.entity';
import { videoThumbnails } from './video-thumbnail.entity';
import { countriesOption } from '@metube/utils';
import { categories } from '../../category/entities';

export const videoTypeEnum = pgEnum('video_type', ['NORMAL', 'SHORT', 'LIVE', 'PREMIERE']);

export function generateCountriesEnum(countries: { value: string; label: string }[]) {
  const countryCodes = countries.map(country => country.value) as [string, ...string[]];
  return pgEnum('country_code', countryCodes);
}

export const countriesEnum = generateCountriesEnum(countriesOption);

export const videos = pgTable(
  'videos',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    videoType: videoTypeEnum('video_type').notNull(),
    categoryId: uuid('category_id').references(() => categories.id),
    channelId: uuid('channel_id').notNull().references(() => channels.id),
    countryCode: countriesEnum('country_code'),
    thumbnailUrl: varchar('thumbnail_url', { length: 500 }),
    durationInMinutes: integer('duration_in_minutes').notNull(),
    durationInSeconds: integer('duration_in_seconds').notNull(),
    sourceType: varchar("source_type", { length: 500 }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    channelIdx: index('video_channel_idx').on(table.channelId),
    categoryIdx: index('video_category_idx').on(table.categoryId),
    fullTextSearchIdx: index('video_title_desc_idx').on(table.title, table.description),
  }),
);

export const videoRelations = relations(videos, ({ one, many }) => ({
  channel: one(channels, {
    fields: [videos.channelId],
    references: [channels.id],
  }),
  categories: one(categories, {
    fields: [videos.categoryId],
    references: [categories.id],
  }),
  videoPublished: many(videoPublished),
  videoFiles: many(videoFile),
  videoSounds: many(videoSound),
  videoLikes: many(videoLike),
  videoDislikes: many(videoDislike),
  videoToHashtags: many(videoToHashtag),
  videoSettings: many(videoSettings),
  videoStats: many(videoStats),
  videoThumbnails: many(videoThumbnails),
}));

export type Video = typeof videos.$inferSelect;
export type VideoInsert = typeof videos.$inferInsert;
