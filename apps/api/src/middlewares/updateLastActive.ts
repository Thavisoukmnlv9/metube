import { createMiddleware } from 'hono/factory';

import { eq } from 'drizzle-orm';
import drizzleDb from '@metube/db';
import { user } from '../modules/user/entities';
import { auth } from '../lib/auth';

export default createMiddleware<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>(async (c, next) => {
  const currentUser = c.var.user;

  if (currentUser?.id) {
    try {
      const found = await drizzleDb.query.user.findFirst({
        where: eq(user.id, currentUser.id),
        columns: {
          lastActiveAt: true,
          role: true,
        },
      });
      const now = new Date();
      const last = found?.lastActiveAt ? new Date(found.lastActiveAt) : null;
      const diff = last ? now.getTime() - last.getTime() : Infinity;
      const waitTime = found?.role !== 'user' ? 10 * 60 * 1000 : 5 * 60 * 1000;

      if (diff > waitTime) {
        await drizzleDb
          .update(user)
          .set({ lastActiveAt: now.toISOString() })
          .where(eq(user.id, currentUser.id));
      }
    } catch (error) {
      console.error('[updateLastActive middleware error]', error);
    }
  }

  await next();
});
