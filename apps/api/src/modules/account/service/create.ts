import { ICreateAccountDto } from '@metube/dto';
import { ensureExists } from '../../../common/ensure-data';
import { IUser, user as users } from '../../user/entities';
import { account as accounts, IAccount } from '../entities';
import { isNull } from 'drizzle-orm';
import drizzleDb from '@metube/db';
import { randomUUIDv7 } from 'bun';
import { formatError } from './shared';

export const createAccount = async (data: ICreateAccountDto): Promise<IAccount> => {
  try {
    const user: IUser = await ensureExists({ table: users, column: users.id, value: data.userId });
    if (user.role !== 'admin') {
      const existingAccount = await ensureExists({
        table: accounts,
        column: accounts.userId,
        value: data.userId,
        where: isNull(accounts.deletedAt),
      });
      if (existingAccount) {
        throw new Error(
          JSON.stringify({
            code: 'ALREADY_EXISTS',
            message: 'Account already exists for this user',
          }),
        );
      }
    }
    const [account] = await drizzleDb
      .insert(accounts)
      .values({
        ...data,
        password: data.password ? await Bun.password.hash(data.password) : null,
        id: randomUUIDv7(),
        accountId: randomUUIDv7(),
        providerId: 'credential',
        createdAt: new Date().toDateString(),
        updatedAt: new Date().toDateString(),
      })
      .returning();
    return account;
  } catch (error) {
    console.error('Error creating account:', error);
    throw formatError(error, 'CREATE_ACCOUNT_FAILED');
  }
};
