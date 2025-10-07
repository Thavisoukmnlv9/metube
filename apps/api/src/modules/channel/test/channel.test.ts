// tests/createChannel.test.ts
import { describe, it, expect } from 'bun:test';
import * as channelService from '../service/create'; // adjust the path accordingly
import db from '@metube/db';

import { channelMembers } from '../../channel-member/entities';
import { eq } from 'drizzle-orm';

describe('createChannel', () => {
  const mockUserId = '0196a4d4-c75a-7000-ac32-004b45eb2ca2';
  const mockData = {
    userId: mockUserId,
    channelName: 'sdfdfsd',
    description: 'This is a test channel',
    emailContactInfo: 'test@example.com',
  };

  it('should create a channel and a channel member as OWNER', async () => {
    const channel = await channelService.createChannel(mockData);

    expect(channel).toHaveProperty('id');
    expect(channel.channelName).toBe(mockData.channelName);

    const members = await db
      .select()
      .from(channelMembers)
      .where(eq(channelMembers.channelId, channel.id));

    const owner = members.find((m) => m.userId === mockUserId);
    expect(owner).toBeDefined();
    expect(owner?.type).toBe('OWNER');
  });
});
