import drizzleDb from '@metube/db';
import { account as accounts, IAccount } from '../entities';
import { eq } from 'drizzle-orm';
import { formatError } from './shared';

export const deleteAccount = async (id: string): Promise<IAccount> => {
  try {
    const [account] = await drizzleDb
      .update(accounts)
      .set({ deletedAt: new Date() })
      .where(eq(accounts.id, id))
      .returning();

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
    console.error('Error deleting account:', error);
    throw formatError(error, 'DELETE_ACCOUNT_FAILED');
  }
};
