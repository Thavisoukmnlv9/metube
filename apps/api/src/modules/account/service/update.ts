import { IUpdateAccountDto } from '@metube/dto';
import drizzleDb from '@metube/db';
import { account as accounts, IAccount } from '../entities';
import { eq } from 'drizzle-orm';
import { formatError } from './shared';

export const updateAccount = async (
  id: string,
  data: Partial<IUpdateAccountDto>,
): Promise<IAccount> => {
  try {
    const [account] = await drizzleDb
      .update(accounts)
      .set({ ...data, updatedAt: new Date().toDateString() })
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
    console.error('Error updating account:', error);
    throw formatError(error, 'UPDATE_ACCOUNT_FAILED');
  }
};
