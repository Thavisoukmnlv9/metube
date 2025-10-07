import { pgTable, text, jsonb, timestamp, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const appSettingDefaults = pgTable(
  'app_setting_defaults',
  {
    category: text('category').notNull(),
    key: text('key').notNull(),
    value: jsonb('value').notNull(),
  },
  (table) => [primaryKey({ columns: [table.category, table.key] })],
);

export const appSettingOverrides = pgTable(
  'app_setting_overrides',
  {
    category: text('category').notNull(),
    key: text('key').notNull(),
    value: jsonb('value').notNull(),
    updatedAt: timestamp('updated_at').defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.category, table.key] })],
);

export const appSettingDefaultsRelations = relations(appSettingDefaults, ({ one }) => ({
  override: one(appSettingOverrides, {
    fields: [appSettingDefaults.category, appSettingDefaults.key],
    references: [appSettingOverrides.category, appSettingOverrides.key],
  }),
}));

export const appSettingOverridesRelations = relations(appSettingOverrides, ({ one }) => ({
  default: one(appSettingDefaults, {
    fields: [appSettingOverrides.category, appSettingOverrides.key],
    references: [appSettingDefaults.category, appSettingDefaults.key],
  }),
}));
