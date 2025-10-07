import { betterAuth, User } from 'better-auth';
import { Pool } from 'pg';
import { admin, customSession, openAPI } from 'better-auth/plugins';
import { emailQueue } from '../modules/auth/emailQueue';
import { env } from '../config/env';
import { handleSessionCreation } from '../modules/auth/services/handleSessionCreation';
import { randomUUIDv7 } from 'bun';
import drizzleDb from './drizzleDb';
import { eq } from 'drizzle-orm';
import { user as users } from '../modules/user/entities';

const createDatabasePool = () => new Pool({ connectionString: env.DATABASE_URL });

export const hashPassword = async (password: string) => await Bun.password.hash(password);

const verifyPassword = async ({ hash, password }: { hash: string; password: string }) =>
  await Bun.password.verify(password, hash);

const sendResetPasswordEmail = async ({ user, url }: { user: User; url: string }) => {
  await emailQueue.add('send-reset-password', {
    to: user.email,
    username: user.name,
    resetLink: url,
  });
};

export const auth = betterAuth({
  advanced: {
    database: {
      generateId: () => randomUUIDv7(),
    },
  },
  database: createDatabasePool(),
  basePath: `/auth`,
  emailVerification: { sendOnSignUp: true },
  emailAndPassword: {
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
    enabled: true,
    sendResetPassword: sendResetPasswordEmail,
    requireEmailVerification: true,
  },
  plugins: [
    admin(),
    openAPI(),
    customSession(async ({ user, session }) => {
      const userData = await drizzleDb.query.user.findFirst({
        where: eq(users.id, user.id),
        columns: { roleId: true },
        with: {
          role: {
            columns: {
              permissions: true,
            },
          },
        },
      });
      return {
        permissions: userData?.role?.permissions ? userData?.role?.permissions.split(',') : [],
        user,
        session,
      };
    }),
  ],
  databaseHooks: {
    session: {
      create: {
        after: handleSessionCreation,
      },
    },
  },
  trustedOrigins: ['http://localhost:5173'],
});
