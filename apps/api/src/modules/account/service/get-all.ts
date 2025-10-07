import { isNull } from 'drizzle-orm';
import { account as accounts, IAccount } from '../entities';
import drizzleDb from '@metube/db';
import { formatError } from './shared';

export const getAllAccounts = async (): Promise<IAccount[]> => {
  try {
    const product = await drizzleDb.query.account.findMany({
      where: isNull(accounts.deletedAt),
      with: {},
    });
    return product;
  } catch (error) {
    console.error('Error fetching all accounts:', error);
    throw formatError(error, 'GET_ALL_ACCOUNTS_FAILED');
  }
};
