import { trpcServer } from '@hono/trpc-server';
import { Hono } from 'hono';
import { appRouter } from './routes';
import { auth } from './lib/auth';
import { cors } from 'hono/cors';
import attachSession from './middlewares/attachSession';
import { env } from './config/env';
import { TRPCError } from '@trpc/server';
import drizzleDb from './lib/drizzleDb';
import { user } from './modules/user/entities';
import { eq } from 'drizzle-orm';
import './modules/auth/emailWorker';
import './modules/video/service/hashtagGrowthWorker';
import updateLastActive from './middlewares/updateLastActive';

const app = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

app.use(
  cors({
    origin: 'http://localhost:5173',
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    exposeHeaders: ['Content-Length'],
    maxAge: 600,
    credentials: true,
  }),
);

app.use(attachSession, updateLastActive);

app.use(
  '/trpc/*',
  trpcServer({
    router: appRouter,
    createContext: async (_opts, c) => {
      if (!c.var.user) {
        throw new TRPCError({
          code: 'UNAUTHORIZED',
        });
      }

      return {
        user: c.var.user,
      };
    },
  }),
);

app.on(['POST', 'GET'], `/auth/*`, async (c) => {
  const { path } = c.req;
  const clonedRequest = c.req.raw.clone();

  switch (path) {
    case env.API_PREFIX + '/auth/get-session': {
      if (!c.var.user || !c.var.session) {
        return c.json<{ message: string }>(
          { message: 'You are not logged in. Please log in to continue.' },
          401,
        );
      }
      break;
    }

    case env.API_PREFIX + '/auth/forget-password': {
      const { email } = await c.req.json();

      const userData = await drizzleDb.query.user.findFirst({
        where: eq(user.email, email),
        columns: { id: true },
      });

      if (!userData) {
        return c.json({ message: 'User not found. Please check the email and try again.' }, 404);
      }
      break;
    }

    default:
      break;
  }

  return auth.handler(clonedRequest as unknown as Request);
});

export default {
  port: 3000,
  fetch: app.fetch,
};
