// middlewares/auth.ts
import { createMiddleware } from 'hono/factory';

const authMiddleware = createMiddleware(async (c, next) => {
  const authHeader = c.var.user;
  if (!authHeader) {
    return c.json({ message: 'Unauthorized' }, 401);
  }

  await next();
});

export default authMiddleware;
