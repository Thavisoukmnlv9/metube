import { describe, expect, it } from 'bun:test';
import {
  createAccount,
  updateAccount,
  deleteAccount,
  getOneAccount,
  getAllAccounts,
} from '../service';
import { IupdateAccountDto } from '@metube/dto';
import { faker } from '@faker-js/faker';

describe('Account Service Tests', () => {
  let testAccountId: string;

  it('should create an account', async () => {
    const validData = {
      userId: '0196a4d4-9819-7000-9e17-3bc3ba9cd4a8',
      password: 'password123',
    };
    const newAccount = await createAccount(validData);
    console.log('newAccount', newAccount);
    expect(newAccount).toHaveProperty('id');
    testAccountId = newAccount.id;
  });

  it('should update an account', async () => {
    const updatedData: IupdateAccountDto = { username: faker.internet.username() };
    const updatedAccount = await updateAccount(testAccountId, updatedData);
    expect(updatedAccount).toHaveProperty('id', testAccountId);
  });
  it('should fetch one account', async () => {
    const account = await getOneAccount(testAccountId);
    expect(account).toHaveProperty('id', testAccountId);
  });

  it('should delete an account', async () => {
    const deletedAccount = await deleteAccount(testAccountId);
    expect(deletedAccount).toHaveProperty('deletedAt');
  });

  it('should fetch all accounts', async () => {
    const accounts = await getAllAccounts();
    expect(Array.isArray(accounts)).toBe(true);
  });
});
