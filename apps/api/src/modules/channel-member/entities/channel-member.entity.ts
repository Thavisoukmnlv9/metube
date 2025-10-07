import { boolean, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

import { channels } from '../../channel/entities';
import { user as users } from '../../user/entities';
export const typeChannelMembers = pgEnum('type', ['OWNER', 'EDITOR', 'VIEWER']);

export const channelMembers = pgTable('channel_members', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id').references(() => users.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  channelId: uuid('channel_id').references(() => channels.id, {
    onDelete: 'cascade',
    onUpdate: 'cascade',
  }),
  type: typeChannelMembers().default('OWNER'),
  isClient: boolean().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export const channelMembersRelations = relations(channelMembers, ({ one }) => ({
  user: one(users, {
    fields: [channelMembers.userId],
    references: [users.id],
  }),
  channel: one(channels, {
    fields: [channelMembers.channelId],
    references: [channels.id],
  }),
}));

export type IChannelMembers = typeof channelMembers.$inferSelect;
