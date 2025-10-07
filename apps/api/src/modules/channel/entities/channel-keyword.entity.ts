import { pgTable, primaryKey, uuid } from 'drizzle-orm/pg-core';
import { channels } from './channel.entity';

import { relations } from 'drizzle-orm';
import { hashtags } from '../../hashtag/entities';

export const channelKeyword = pgTable(
  'channel_keyword',
  {
    channelId: uuid('channel_id')
      .references(() => channels.id, {
        onUpdate: 'cascade',
        onDelete: 'cascade',
      })
      .notNull(),
    keywordId: uuid('keyword_id').references(() => hashtags.id, {
      onUpdate: 'cascade',
      onDelete: 'set null',
    }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.channelId, table.keywordId] })],
);

export const channelHashtagRelations = relations(channelKeyword, ({ one }) => ({
  channels: one(channels, {
    fields: [channelKeyword.channelId],
    references: [channels.id],
  }),
  categories: one(hashtags, {
    fields: [channelKeyword.keywordId],
    references: [hashtags.id],
  }),
}));

export type IChannelHashtag = typeof channelKeyword.$inferSelect;
