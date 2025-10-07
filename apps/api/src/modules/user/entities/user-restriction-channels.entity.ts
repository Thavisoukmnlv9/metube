import { pgTable, uuid } from 'drizzle-orm/pg-core';
import { userRestrictions } from './user-restrictions.entity';
import { relations } from 'drizzle-orm';
import { channels } from '../../channel/entities';

export const userRestrictionChannels = pgTable('user_restriction_channels', {
  id: uuid('id').defaultRandom().primaryKey(),

  restrictionId: uuid('restriction_id')
    .notNull()
    .references(() => userRestrictions.id, {}),
  channelId: uuid('channel_id').notNull(),
});

export const userRestrictionChannelsRelations = relations(userRestrictionChannels, ({ one }) => ({
  restriction: one(userRestrictions, {
    fields: [userRestrictionChannels.restrictionId],
    references: [userRestrictions.id],
  }),
  channel: one(channels, {
    fields: [userRestrictionChannels.channelId],
    references: [channels.id],
  }),
}));
