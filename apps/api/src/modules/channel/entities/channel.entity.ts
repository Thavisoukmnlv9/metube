import { relations } from 'drizzle-orm';
import { pgTable, varchar, timestamp, uuid, integer } from 'drizzle-orm/pg-core';
import { channelMembers } from '../../channel-member/entities';
import { userRestrictionChannels } from '../../user/entities/user-restriction-channels.entity';
import { categories } from '../../category/entities';

export const channels = pgTable('channels', {
  id: uuid('id').defaultRandom().primaryKey(),
  bannerImage: varchar('banner_image', { length: 200 }),
  channel: varchar('channel', { length: 255 }).notNull(),
  channelImage: varchar('channel_image', { length: 255 }),
  channelName: varchar('channel_name').unique().notNull(),
  contentTypeId: uuid('content_type_id').references(() => categories.id),
  emailContactInfo: varchar('email_contact_info', { length: 255 }),
  strike: integer('strike').default(0),
  subscriberCount: integer('subscriber_count').default(0),
  videoCount: integer('video_count').default(0),
  description: varchar('description', { length: 1000 }),
  country: varchar('country', { length: 50 }),
  channelCode: uuid('channel_code').defaultRandom().unique(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export const channelsRelations = relations(channels, ({ many, one }) => ({
  channelMembers: many(channelMembers),
  restrictions: many(userRestrictionChannels),
  category: one(categories, {
    fields: [channels.contentTypeId],
    references: [categories.id],
  }),
}));

export type ChannelType = typeof channels.$inferSelect;
export type ChannelInsert = typeof channels.$inferInsert;
