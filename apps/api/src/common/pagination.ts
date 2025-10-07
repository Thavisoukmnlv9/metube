import { AnyColumn, SQL, Table, and, asc, desc } from 'drizzle-orm';

import drizzleDb from '@metube/db';

interface JoinOption {
  table: Table;
  on: SQL<unknown>;
  type?: 'inner' | 'left' | 'right' | 'full';
}

interface DynamicQueryOptions<T> {
  from: Table;
  select: Record<string, any>;
  joins?: JoinOption[];
  where?: SQL<unknown>[];
  orderBy?: {
    column: AnyColumn;
    direction?: 'asc' | 'desc';
  }[];
  page?: number;
  limit?: number;
}
/**
 * Builds a dynamic query with optional joins, where conditions, ordering, and pagination.
 *
 * @param from - The base table to select from.
 * @param select - An object representing the columns to select.
 * @param joins - An array of join configurations. Each item specifies a table, ON condition, and optional join type.
 * @param where - An array of WHERE conditions to filter rows.
 * @param orderBy - An object specifying the column to order by and the sorting direction (asc or desc).
 * @param page - The page number for pagination.
 * @param limit - The number of rows to fetch per page.
 *
 * @returns The constructed dynamic query.
 */
export const buildQueryPagination = <T = any>({
  from,
  select,
  joins = [],
  where = [],
  orderBy = [],
  page = 1,
  limit = 10,
}: DynamicQueryOptions<T>) => {
  let query = drizzleDb.select(select).from(from).$dynamic();

  // Apply joins dynamically
  for (const join of joins) {
    const { table, on, type = 'inner' } = join;
    if (type === 'left') query = query.leftJoin(table, on);
    else if (type === 'right' && query.rightJoin) query = query.rightJoin(table, on);
    else query = query.innerJoin(table, on);
  }

  // Apply where conditions
  if (where.length > 0) {
    query = query.where(and(...where));
  }

  // Apply ordering
  if (orderBy.length > 0) {
    query = query.orderBy(
      ...orderBy.map(({ column, direction }) =>
        direction === 'desc' ? desc(column) : asc(column),
      ),
    );
  }
  // Apply pagination
  if (typeof limit === 'number' && typeof page === 'number') {
    const offset = (page - 1) * limit;
    query = query.limit(limit).offset(offset);
  }

  return query;
};
