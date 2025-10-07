import drizzleDb from '@metube/db';
import { IRestrictionDto } from '@metube/dto';
import { eq, and, desc } from 'drizzle-orm';
import { userRestrictions } from '../entities/user-restrictions.entity';
import { userRestrictionChannels } from '../entities/user-restriction-channels.entity';

export async function getRestrictionUser(
  userId: string,
  type: IRestrictionDto['type'],
): Promise<IRestrictionDto | null> {
  const [latest] = await drizzleDb
    .select()
    .from(userRestrictions)
    .where(and(eq(userRestrictions.userId, userId), eq(userRestrictions.type, type)))
    .orderBy(desc(userRestrictions.createdAt))
    .limit(1);

  if (!latest) return null;

  let channelIds: string[] = [];

  if (latest.scope === 'specific') {
    const channelRows = await drizzleDb
      .select({
        channelId: userRestrictionChannels.channelId,
      })
      .from(userRestrictionChannels)
      .where(eq(userRestrictionChannels.restrictionId, latest.id));

    channelIds = channelRows.map((c) => c.channelId);
  }

  const defaultValues: IRestrictionDto = {
    id: latest.id,
    userId: latest.userId,
    type: latest.type,
    scope: latest.scope,
    reason: latest.reason ?? '',
    notes: latest.notes ?? '',
    restrictType: latest.isPermanent ? 'permanent' : 'temporary',
    durationDays:
      latest.durationDays !== null &&
      ['1', '3', '7', '14', '30', '90'].includes(String(latest.durationDays))
        ? (String(latest.durationDays) as '1' | '3' | '7' | '14' | '30' | '90')
        : undefined,
    expiresAt: undefined,
    notifyUser: latest.notifyUser ?? false,
    channelIds: channelIds.length ? channelIds : undefined,
  };

  return defaultValues;
}
