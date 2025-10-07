import { pgTable, uuid, index, pgEnum, boolean } from 'drizzle-orm/pg-core';
import { videos } from './video.entity';
import { relations } from 'drizzle-orm';

export const privacyEnum = pgEnum('privacy', [
  'PUBLIC',
  'PRIVATE',
  'UNLISTED',
  'SUBSCRIBER_ONLY',
  'MODERATED_VIEW',
]);

export const audienceEnum = pgEnum('audience', ['KIDS', 'TEENS', 'ADULTS', 'SENIORS', 'ALL']);

export const licenseRightsEnum = pgEnum('license_rights', [
  'COMMERCIAL_LICENSE',
  'CREATIVE_COMMONS',
  'STANDARD_LICENSE',
  'SUBSCRIBER_ONLY',
  'MODERATED_VIEW',
]);

export const commentSettingEnum = pgEnum('comment_setting', [
  'ALLOW_ALL',
  'DISABLED',
  'MODERATE_INAPPROPRIATE',
  'MODERATE_ALL',
  'SUBSCRIBER_ONLY',
]);

export const videoStatusEnum = pgEnum('video_status', [
  'PUBLISHED',
  'DRAFT',
  'UNDER_REVIEW',
  'BANDED',
]);

export const videoSettings = pgTable(
  'video_settings',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    privacy: privacyEnum('privacy').notNull(),
    videoId: uuid('video_id')
      .notNull()
      .references(() => videos.id, { onDelete: 'cascade' }),
    commentSetting: commentSettingEnum('comment_setting').notNull(),
    licenseRights: licenseRightsEnum('license_rights').notNull(),
    audience: audienceEnum('audience').notNull().default('ALL'),
    allowEmbedding: boolean('allow_embedding').notNull().default(false),
    videoStatus: videoStatusEnum('video_status'),
    publishToSubscriberFeed: boolean('publish_to_subscriber_feed').notNull().default(false),
  },
  (table) => ({
    videoIdx: index('video_settings_video_idx').on(table.videoId),
  }),
);

export const videoSettingsRelations = relations(videoSettings, ({ one }) => ({
  video: one(videos, {
    fields: [videoSettings.videoId],
    references: [videos.id],
  }),
}));
