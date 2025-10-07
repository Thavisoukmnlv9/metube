import { TRPCError } from '@trpc/server';
import { eq, AnyColumn, SQL, and } from 'drizzle-orm';
import drizzleDb from '../lib/drizzleDb';
import { AnyPgTable } from 'drizzle-orm/pg-core';

interface EnsureOptions {
  table: AnyPgTable;
  column: AnyColumn;
  value: string | number | boolean;
  where?: SQL;
}

const findByValue = async <T>({ table, column, value, where }: EnsureOptions): Promise<T> => {
  const conditions = where ? and(eq(column, value), where) : eq(column, value);
  const [result] = await drizzleDb.select().from(table).where(conditions).limit(1);

  return result as T;
};

export const ensureService = {
  async ensureUnique({ table, column, value }: EnsureOptions) {
    const existing = await findByValue({ table, column, value });

    if (existing) {
      throw new TRPCError({
        code: 'CONFLICT',
        message: `Value "${value}" already exists in column "${column.name}".`,
      });
    }
  },
};
export const ensureExists = async <T>({
  table,
  column,
  value,
  where,
}: EnsureOptions): Promise<T> => {
  const result = await findByValue({ table, column, value, where });

  if (!result) {
    throw new TRPCError({
      code: 'NOT_FOUND',
      message: `Value "${value}" not found in column "${column.name}".`,
    });
  }

  return result as T;
};

export const ensureUnique = async ({
  table,
  column,
  value,
  where,
}: EnsureOptions): Promise<void> => {
  const existing = await findByValue({ table, column, value, where });
  if (existing) {
    throw new TRPCError({
      code: 'CONFLICT',
      message: `${column.name}: ${value} already exists.`,
    });
  }
};
