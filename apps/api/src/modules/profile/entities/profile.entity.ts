import { relations } from 'drizzle-orm';

import { date, pgEnum, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { user } from '../../user/entities';

export const genderEnum = pgEnum('gender', ['MALE', 'FEMALE', 'OTHER']);

export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey().defaultRandom(),
  gender: genderEnum('gender').default('OTHER'),
  dob: date('dob').notNull(),
  country: varchar('country', { length: 30 }),
  userId: text('user_id')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade', onUpdate: 'cascade' })
    .unique(),
  bio: text(),
  links: text().array(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export const profileRelations = relations(profiles, ({ one, many }) => ({
  user: one(user, {
    fields: [profiles.userId],
    references: [user.id],
  }),
}));

export type IProfile = typeof profiles.$inferSelect;
