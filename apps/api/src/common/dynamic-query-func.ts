import drizzleDb from '@metube/db';
import { AnyColumn, asc, count, desc, SQL, SQLWrapper } from 'drizzle-orm';
import { PgSelect, PgTableWithColumns } from 'drizzle-orm/pg-core';

export function withPagination<T extends PgSelect>(
  qb: T,
  { page = 1, limit = 10 }: { page: number; limit: number },
) {
  return qb.limit(limit).offset((page - 1) * limit);
}

export function withSorter<T extends PgSelect>(
  qb: T,
  {
    sortByKey,
    sortOrder = 'asc',
    sortByMapping,
  }: {
    sortByKey: string;
    sortOrder?: 'asc' | 'desc';
    sortByMapping: Record<string, AnyColumn | SQLWrapper>;
  },
) {
  const sortByColumn = sortByMapping[sortByKey] || Object.values(sortByMapping)[0];
  return qb.orderBy(sortOrder === 'asc' ? asc(sortByColumn) : desc(sortByColumn));
}

export async function withCount(table: PgTableWithColumns<any>, conditional?: SQL<unknown>) {
  const [total] = await drizzleDb.select({ count: count() }).from(table).where(conditional);
  return total.count;
}
