import drizzleDb from '@metube/db';
import { and, count, SQL, Table } from 'drizzle-orm';

type JoinType = 'inner' | 'left' | 'right';

interface DynamicJoin {
  table: Table;
  on: SQL<unknown>;
  type?: JoinType;
}

/**
 * Counts rows from a base table with optional dynamic joins and an optional WHERE clause.
 *
 * @param baseTable - The main table to select from.
 * @param joins - An array of join configurations. Each item specifies the table to join, the ON condition, and the join type ('inner', 'left', 'right'). Default is 'inner' join.
 * @param where - An optional WHERE condition to filter the rows. If not provided, no filter is applied.
 *
 * @returns The total count of rows after applying the joins and the optional WHERE condition.
 */
export async function countRowsWithJoins({
  baseTable,
  joins = [],
  where,
}: {
  baseTable: Table;
  joins: DynamicJoin[];
  where?: SQL<unknown>[];
}): Promise<number> {
  // Initialize the builder with count and from the baseTable
  let builder = drizzleDb
    .select({ count: count().as('count') })
    .from(baseTable)
    .$dynamic();

  // Apply joins dynamically based on the join type
  for (const join of joins) {
    const { table, on, type = 'inner' } = join;

    // Applying different join types: left, right, or inner
    if (type === 'left') {
      builder = builder.leftJoin(table, on);
    } else if (type === 'right' && builder.rightJoin) {
      builder = builder.rightJoin(table, on);
    } else {
      builder = builder.innerJoin(table, on);
    }
  }

  // Apply the optional WHERE clause if provided
  if (where) {
    builder = builder.where(and(...where));
  }

  // Execute the query and return the count of matching rows
  const [result] = await builder.execute();
  return Number(result?.count ?? 0); // Return the count, defaulting to 0 if undefined
}
