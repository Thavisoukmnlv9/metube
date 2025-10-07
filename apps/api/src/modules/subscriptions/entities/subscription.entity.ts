import { boolean, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';

import { channels } from '../../channel/entities';
import { relations } from 'drizzle-orm';
import { account } from '../../auth/entities';

export const subscriptions = pgTable(
  'subscriptions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    accountId: text('account_id').references(() => account.id, {
      onDelete: 'cascade',
      onUpdate: 'cascade',
    }),
    notify: boolean('notify').notNull().default(true),
    channelId: uuid('channel_id').references(() => channels.id, {
      onDelete: 'cascade',
      onUpdate: 'cascade',
    }),
    subscribedAt: timestamp('subscribed_at', { withTimezone: true }).defaultNow(),
  },
  (table) => [uniqueIndex('unique_subscription').on(table.accountId, table.channelId)],
);

export const subscriptionRelations = relations(subscriptions, ({ one }) => ({
  user: one(account, {
    fields: [subscriptions.accountId],
    references: [account.id],
  }),
  channel: one(channels, {
    fields: [subscriptions.channelId],
    references: [channels.id],
  }),
}));

export type ISubscription = typeof subscriptions.$inferSelect;
