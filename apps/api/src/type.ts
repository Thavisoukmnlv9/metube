import db from '@metube/db';
import { auth } from './lib/auth';
import { appRouter } from './routes';

export type HonoContext = {
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
};
export type AppRouter = typeof appRouter;

export type Transaction = Parameters<Parameters<(typeof db)['transaction']>[0]>[0];
