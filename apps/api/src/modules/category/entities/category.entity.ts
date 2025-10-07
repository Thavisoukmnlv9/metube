import {
  pgTable,
  varchar,
  timestamp,
  pgEnum,
  uuid,
  boolean,
  integer,
  unique,
  text,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const categoriesVisibility = pgEnum('visibility', ['PRIVATE', 'PUBLIC']);

export const categories = pgTable(
  'categories',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    slug: varchar('slug', { length: 255 }).notNull(),
    emoji: varchar('emoji'),
    videoCount: integer('video_count').default(0),
    isFeatured: boolean('is_featured').default(false),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
    description: text('description'),
  },
  (table) => [unique().on(table.name), unique().on(table.slug)],
);

export const categoryHierarchy = pgTable('category_hierarchy', {
  parentId: uuid('parent_id')
    .notNull()
    .references(() => categories.id, {
      onDelete: 'cascade',
      onUpdate: 'cascade',
    }),
  childId: uuid('child_id')
    .notNull()
    .references(() => categories.id, {
      onDelete: 'cascade',
      onUpdate: 'cascade',
    }),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  parentRelations: many(categoryHierarchy, { relationName: 'parent' }),
  childRelations: many(categoryHierarchy, { relationName: 'child' }),
}));

export const categoryHierarchyRelations = relations(categoryHierarchy, ({ one }) => ({
  parent: one(categories, {
    fields: [categoryHierarchy.parentId],
    references: [categories.id],
    relationName: 'parent',
  }),
  child: one(categories, {
    fields: [categoryHierarchy.childId],
    references: [categories.id],
    relationName: 'child',
  }),
}));