import { relations } from "drizzle-orm";
import { pgEnum, pgTable, varchar, uuid, boolean, timestamp, uniqueIndex, bigint, integer, real, primaryKey } from "drizzle-orm/pg-core";
import { videoToHashtag } from "../../video/entities";

export const hashtagStatusEnum = pgEnum('hashtag_status', ['ACTIVE', 'BANNED']);

export const hashtags = pgTable('hashtags', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  status: hashtagStatusEnum('status').notNull().default('ACTIVE'),
  manuallySetTrending: boolean('manually_set_trending').notNull().default(false),
  isFeatured: boolean('is_featured').notNull().default(false),
  lastUsedAt: timestamp('last_used_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => ({
  uniqueName: uniqueIndex('hashtags_name_idx').on(table.name),
}));

export const hashtagGrowthHistory = pgTable('hashtag_growth_history', {
  hashtagId: uuid('hashtag_id').notNull().references(() => hashtags.id, {
    onDelete: 'cascade',
    onUpdate: 'cascade',
  }),
  recordedAt: timestamp('recorded_at', { withTimezone: true }).notNull(),
  videoCount: bigint('video_count', { mode: 'number' }).default(0),
  trendingRank: integer('trending_rank'),
  growthRate: real('growth_rate'),
}, (table) => ({
  primaryKey: [table.hashtagId, table.recordedAt],
}));

export const relatedHashtags = pgTable('related_hashtags', {
  sourceHashtagId: uuid('source_hashtag_id')
    .notNull()
    .references(() => hashtags.id, { onDelete: 'cascade' }),
  relatedHashtagId: uuid('related_hashtag_id')
    .notNull()
    .references(() => hashtags.id, { onDelete: 'cascade' }),
  coOccurrenceCount: integer('co_occurrence_count').notNull().default(1),
}, (table) => ({
  pk: primaryKey(table.sourceHashtagId, table.relatedHashtagId),
}));


export const hashtagsRelations = relations(hashtags, ({ many }) => ({
  growthHistory: many(hashtagGrowthHistory),
  videoToHashtags: many(videoToHashtag),
  relatedAsSource: many(relatedHashtags, {
    relationName: 'sourceHashtag',
  }),
  relatedAsTarget: many(relatedHashtags, {
    relationName: 'relatedHashtag',
  }),
}));

export const hashtagGrowthHistoryRelations = relations(hashtagGrowthHistory, ({ one }) => ({
  hashtag: one(hashtags, {
    fields: [hashtagGrowthHistory.hashtagId],
    references: [hashtags.id],
  }),
}));

export const relatedHashtagsRelations = relations(relatedHashtags, ({ one }) => ({
  sourceHashtag: one(hashtags, {
    fields: [relatedHashtags.sourceHashtagId],
    references: [hashtags.id],
    relationName: 'sourceHashtag',
  }),
  relatedHashtag: one(hashtags, {
    fields: [relatedHashtags.relatedHashtagId],
    references: [hashtags.id],
    relationName: 'relatedHashtag',
  }),
}));
