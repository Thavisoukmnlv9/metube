import { describe, it, expect, beforeAll, afterAll } from 'bun:test';
import drizzleDb from '@metube/db';
import {
  createSubscription,
  deleteSubscription,
  getAllSubscription,
  getSubscriptionByUser,
  updateSubscription,
} from '../service';

let testSubscriptionId: string;
const testAccountId = 'user-uuid';
const testChannelId = 'channel-uuid';

describe('Subscription Service', () => {
  it('should create a subscription', async () => {
    const result = await createSubscription({
      accountId: testAccountId,
      channelId: testChannelId,
      notify: true,
    });
    expect(result).toHaveProperty('id');
    expect(result.accountId).toBe(testAccountId);
    expect(result.channelId).toBe(testChannelId);
    testSubscriptionId = result.id;
  });

  it('should update a subscription', async () => {
    const updated = await updateSubscription(testSubscriptionId, { notify: false });
    expect(updated.notify).toBe(false);
  });

  it('should get subscription by user', async () => {
    const subscriptions = await getSubscriptionByUser(testAccountId);
    expect(Array.isArray(subscriptions)).toBe(true);
    expect(subscriptions.length).toBeGreaterThan(0);
  });

  it('should get all subscriptions', async () => {
    const allSubs = await getAllSubscription();
    expect(Array.isArray(allSubs)).toBe(true);
  });

  it('should delete a subscription', async () => {
    const deleted = await deleteSubscription(testSubscriptionId);
    expect(deleted.id).toBe(testSubscriptionId);
  });
});
