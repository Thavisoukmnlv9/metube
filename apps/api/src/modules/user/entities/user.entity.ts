import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { account, session } from '../../auth/entities';
import { profiles } from '../../profile/entities';
import { roles } from '../../role/entities';
import { userRestrictions } from './user-restrictions.entity';

export const user = pgTable(
  'user',
  {
    id: text().primaryKey().notNull(),
    roleId: uuid('role_id').references(() => roles.id, {
      onDelete: 'set null',
    }),
    name: text().notNull(),
    username: varchar().unique(),
    email: text().notNull(),
    emailVerified: boolean().notNull(),
    image: text(),
    createdAt: timestamp({ mode: 'string' }).notNull(),
    updatedAt: timestamp({ mode: 'string' }).notNull(),
    role: text(),
    banned: boolean().default(false),
    banReason: text(),
    banNote: text('ban_note'),
    banExpires: timestamp({ mode: 'string', withTimezone: true }),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
    lastActiveAt: timestamp('last_active_at', { withTimezone: true, mode: 'string' }),
  },
  (table) => [unique('user_email_key').on(table.email)],
);

export const userRelations = relations(user, ({ many, one }) => ({
  sessions: many(session),
  accounts: many(account),
  profiles: one(profiles, {
    fields: [user.id],
    references: [profiles.userId],
  }),
  role: one(roles, {
    fields: [user.roleId],
    references: [roles.id],
  }),
  restrictions: many(userRestrictions),
}));

export type IUser = typeof user.$inferSelect;
