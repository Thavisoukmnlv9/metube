import { IRestrictionDto } from '@metube/dto';
import { userRestrictions } from '../entities/user-restrictions.entity';
import drizzleDb from '@metube/db';
import { userRestrictionChannels } from '../entities/user-restriction-channels.entity';

export const restrictUser = async ({
  durationDays,
  userId,
  reason,
  scope,
  type,
  notes,
  notifyUser,
  channelIds,
  ...input
}: IRestrictionDto) => {
  try {
    const isPermanent = input.restrictType === 'permanent';
    let expiresAt = input.expiresAt ?? null;

    if (!isPermanent && !expiresAt && durationDays) {
      const future = new Date();
      future.setDate(future.getDate() + parseInt(durationDays, 10));
      expiresAt = future;
    }

    const restrictionId = await drizzleDb.transaction(async (tx) => {
      const insertData = {
        id: input.id,
        userId,
        type,
        scope,
        isPermanent,
        durationDays: durationDays ? parseInt(durationDays, 10) : null,
        reason,
        notes: notes ?? null,
        expiresAt,
        notifyUser,
      };

      const updateData = { ...insertData };

      const [{ restrictionId }] = await tx
        .insert(userRestrictions)
        .values(insertData)
        .onConflictDoUpdate({
          target: userRestrictions.id,
          set: updateData,
        })
        .returning({ restrictionId: userRestrictions.id });

      if (scope === 'specific' && channelIds?.length) {
        const channelEntries = channelIds.map((channelId) => ({
          restrictionId,
          channelId,
        }));

        await tx.insert(userRestrictionChannels).values(channelEntries);
      }

      return restrictionId;
    });

    return { success: true, restrictionId };
  } catch (error) {
    console.error(error);

    throw error;
  }
};
