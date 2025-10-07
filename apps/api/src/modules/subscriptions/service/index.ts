import { eq, isNull, and } from 'drizzle-orm';

import { ICreateSubscriptionDto, IUpdateSubscriptionDto } from '@metube/dto';
import drizzleDb from '@metube/db';

import { ISubscription, subscriptions } from '../entities';

import { channels } from '../../channel/entities';
import { account } from '../../auth/entities';

import { ensureExists } from '../../../common/ensure-data';

export const createSubscription = async (data: ICreateSubscriptionDto): Promise<ISubscription> => {
  try {
    await ensureExists({ table: account, column: account.id, value: data.accountId });
    await ensureExists({ table: channels, column: channels.id, value: data.channelId });
    const [subscription] = await drizzleDb.insert(subscriptions).values(data).returning();
    return subscription;
  } catch (error) {
    console.error('Error creating subscription:', error);
    throw error;
  }
};

export const updateSubscription = async (
  id: string,
  data: IUpdateSubscriptionDto,
): Promise<ISubscription> => {
  try {
    const [subscription] = await drizzleDb
      .update(subscriptions)
      .set(data)
      .where(eq(subscriptions.id, id))
      .returning();
    if (!subscription) throw new Error(`Subscription with id ${id} not found.`);
    return subscription;
  } catch (error) {
    console.error('Error updating subscription:', error);
    throw error;
  }
};

export const deleteSubscription = async (id: string): Promise<ISubscription> => {
  try {
    const [subscription] = await drizzleDb
      .delete(subscriptions)
      .where(eq(subscriptions.id, id))
      .returning();
    if (!subscription) throw new Error(`Subscription with id ${id} not found.`);
    return subscription;
  } catch (error) {
    console.error('Error deleting subscription:', error);
    throw error;
  }
};

export const getSubscriptionByUser = async (id: string): Promise<ISubscription[]> => {
  try {
    const subscription = await drizzleDb.query.subscriptions.findMany({
      with: { user: true, channel: true },
      where: and(eq(subscriptions.accountId, id), isNull(channels.deletedAt)),
    });
    return subscription;
  } catch (error) {
    console.error('Error fetching subscriptions by user:', error);
    throw error;
  }
};

export const getAllSubscription = async (): Promise<ISubscription[]> => {
  try {
    const subscription = await drizzleDb.query.subscriptions.findMany({
      with: { user: true, channel: true },
      where: isNull(channels.deletedAt),
    });
    return subscription;
  } catch (error) {
    console.error('Error fetching all subscriptions:', error);
    throw error;
  }
};
