import {
  pgTable,
  pgEnum,
  uuid,
  serial,
  integer,
  boolean,
  timestamp,
  doublePrecision,
  text,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { countriesOption } from '@metube/utils';

export function generateCountriesEnum(countries: { value: string; label: string }[]) {
  const countryCodes = countries.map(country => country.value) as [string, ...string[]];
  return pgEnum('country_code', countryCodes);
}

export const countriesEnum = generateCountriesEnum(countriesOption);

export const keyword = pgTable('keyword', {
  id: uuid('id').defaultRandom().primaryKey(),
  word: text('word').notNull().unique(),
  lang: text('lang').notNull(),
  isFeatured: boolean('is_featured').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
});

export const keywordMetrics = pgTable('keyword_metrics', {
  id: serial('id').primaryKey(),
  keywordId: uuid('keyword_id').notNull().references(() => keyword.id, { onDelete: 'cascade' }),
  impressions: integer('impressions').default(0).notNull(),
  clicks: integer('clicks').default(0).notNull(),
  ctr: doublePrecision('ctr').default(0).notNull(),
  trend: doublePrecision('trend').default(0).notNull(),
  recordedAt: timestamp('recorded_at', { withTimezone: true }).defaultNow(),
});

export const keywordTargetCountry = pgTable('keyword_target_country', {
  id: serial('id').primaryKey(),
  keywordId: uuid('keyword_id').notNull().references(() => keyword.id, { onDelete: 'cascade' }),
  countryCode: countriesEnum('country_code').notNull(),
});

export const keywordTopCountry = pgTable('keyword_top_country', {
  id: serial('id').primaryKey(),
  keywordId: uuid('keyword_id').notNull().references(() => keyword.id, { onDelete: 'cascade' }),
  countryCode: countriesEnum('country_code').notNull(),
  impressions: integer('impressions').default(0).notNull(),
  clicks: integer('clicks').default(0).notNull(),
});

export const keywordRelations = relations(keyword, ({ many }) => ({
  metrics: many(keywordMetrics),
  targetCountries: many(keywordTargetCountry),
  topCountries: many(keywordTopCountry),
}));

export const keywordMetricsRelations = relations(keywordMetrics, ({ one }) => ({
  keyword: one(keyword, {
    fields: [keywordMetrics.keywordId],
    references: [keyword.id],
  }),
}));

export const keywordTargetCountryRelations = relations(keywordTargetCountry, ({ one }) => ({
  keyword: one(keyword, {
    fields: [keywordTargetCountry.keywordId],
    references: [keyword.id],
  }),
}));

export const keywordTopCountryRelations = relations(keywordTopCountry, ({ one }) => ({
  keyword: one(keyword, {
    fields: [keywordTopCountry.keywordId],
    references: [keyword.id],
  }),
}));


// how to install drizzle-orm

