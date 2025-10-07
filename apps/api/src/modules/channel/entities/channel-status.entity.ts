import { pgEnum, pgTable, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { channels } from './channel.entity';
import { relations } from 'drizzle-orm';
export const channelStatusEnum = pgEnum('channel_status_enum', ['ACTIVE', 'BANNED']);
export const channelStatus = pgTable('channel_status', {
  id: uuid('id').defaultRandom().primaryKey(),
  channelId: uuid('channel_id')
    .references(() => channels.id, {
      onDelete: 'cascade',
      onUpdate: 'cascade',
    })
    .unique(),
  status: channelStatusEnum('status').default('ACTIVE'),
  bannedTime: timestamp('banned_time', { withTimezone: true }),
  reason: varchar('reason', { length: 255 }),
  notes: varchar('notes', { length: 1000 }),
});

export const channelStatusRelations = relations(channelStatus, ({ one }) => ({
  channels: one(channels, {
    fields: [channelStatus.channelId],
    references: [channels.id],
  }),
}));
