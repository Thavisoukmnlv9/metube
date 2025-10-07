import drizzleDb from '@metube/db';
import { and, eq, isNull } from 'drizzle-orm';
import { account as accounts, IAccount } from '../entities';
import { formatError } from './shared';

export const getOneAccount = async (id: string): Promise<IAccount> => {
  try {
    const account = await drizzleDb.query.account.findFirst({
      where: and(isNull(accounts.deletedAt), eq(accounts.id, id)),
    });

    if (!account) {
      throw new Error(
        JSON.stringify({
          code: 'NOT_FOUND',
          message: 'Account not found',
        }),
      );
    }

    return account;
  } catch (error) {
    console.error('Error retrieving account:', error);
    throw formatError(error, 'GET_ACCOUNT_FAILED');
  }
};
