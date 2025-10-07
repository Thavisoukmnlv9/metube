import { pgEnum, pgTable, uuid, varchar } from 'drizzle-orm/pg-core';
import { channels } from './channel.entity';
import { relations } from 'drizzle-orm';
export const channelVerifyEnum = pgEnum('channel_verified_enum', ['VERIFIED', 'UNVERIFIED']);
export const channelVerified = pgTable('channel_verified', {
  id: uuid('id').defaultRandom().primaryKey(),
  channelId: uuid('channel_id')
    .references(() => channels.id, {
      onDelete: 'cascade',
      onUpdate: 'cascade',
    })
    .unique(),
  verified: channelVerifyEnum().default('UNVERIFIED'),
  reason: varchar('reason', { length: 255 }),
  notes: varchar('notes', { length: 1000 }),
});

export const channelVerifiedRelations = relations(channelVerified, ({ one }) => ({
  channels: one(channels, {
    fields: [channelVerified.channelId],
    references: [channels.id],
  }),
}));
