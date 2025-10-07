import drizzleDb from '@metube/db';
import { GenericEndpointContext, Session } from 'better-auth/types';
import { desc, eq, or } from 'drizzle-orm';
import { session } from '../entities';

export const handleSessionCreation: (
  session: Session,
  context?: GenericEndpointContext,
) => Promise<void> = async ({ userId }) => {
  const sessions = await drizzleDb.query.session.findMany({
    where: eq(session.userId, userId),
    columns: { id: true, token: true },
    orderBy: desc(session.createdAt),
  });

  if (sessions.length > 3) {
    try {
      await drizzleDb
        .delete(session)
        .where(
          or(
            ...sessions
              .filter((_, idx) => idx > 2)
              .map((_session) => eq(session.token, _session.token)),
          ),
        );
    } catch (error) {
      console.error(error);
    }
  }
};
