import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
  integer,
  pgEnum,
  index,
} from 'drizzle-orm/pg-core';
import { user } from './user.entity';
import { relations } from 'drizzle-orm';
import { userRestrictionChannels } from './user-restriction-channels.entity';

// ENUMs
export const restrictionTypeEnum = pgEnum('restriction_type', [
  'comment',
  'channel_creation',
  'content_upload',
]);

export const restrictionScopeEnum = pgEnum('restriction_scope', ['all', 'specific']);

export const userRestrictions = pgTable(
  'user_restrictions',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: text('user_id')
      .notNull()
      .references(() => user.id, {
        onDelete: 'cascade',
      }),

    type: restrictionTypeEnum('type').notNull(),
    isPermanent: boolean('is_permanent').notNull(),
    durationDays: integer('duration_days'),
    scope: restrictionScopeEnum('scope').notNull(),
    reason: text('reason').notNull(),
    notes: text('notes'),

    notifyUser: boolean('notify_user').default(false),

    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
  },
  (table) => [index('idx_user_restrictions_expires_at').on(table.expiresAt)],
);

export const userRestrictionsRelations = relations(userRestrictions, ({ one, many }) => ({
  user: one(user, {
    fields: [userRestrictions.userId],
    references: [user.id],
  }),
  restrictedChannels: many(userRestrictionChannels),
}));
