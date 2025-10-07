import drizzleDb from '@metube/db';
import { IGetCategoryCombobox } from '@metube/dto';
import { ilike } from 'drizzle-orm';
import { categories } from '../entities';

export async function getCategoryCombobox(
  input: IGetCategoryCombobox,
): Promise<Array<{ value: string; label: string }>> {
  const query = drizzleDb
    .select({ value: categories.id, label: categories.name, emoji: categories.emoji })
    .from(categories)
    .where(input.search ? ilike(categories.name, `%${input.search}%`) : undefined);

  if (input.offset) query.offset(input.offset);
  if (input.limit) query.limit(input.limit);
  const results = await query;
  return results.map((item) => ({
    value: item.value,
    label: `${item?.emoji ?? ''} ${item.label}`,
  }));
}