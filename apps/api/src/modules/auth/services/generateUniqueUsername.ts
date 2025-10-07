import drizzleDb from '@metube/db';
import { eq } from 'drizzle-orm';
import { account } from '../entities';

export const generateUniqueUsername = async (name: string): Promise<string> => {
  const sanitize = (str: string) =>
    str
      .toLowerCase()
      .replace(/\s+/g, '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '');

  let baseUsername = sanitize(name);

  if (!baseUsername) {
    baseUsername = `user${Math.floor(1000 + Math.random() * 9000)}`;
  }

  let username = baseUsername;
  let counter = 1;

  while (
    await drizzleDb.query.account.findFirst({
      where: eq(account.username, username),
    })
  ) {
    username = `${baseUsername}${counter++}`;
  }

  return username;
};
