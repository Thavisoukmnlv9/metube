import { Queue } from 'bullmq';
import { redis } from '../../../config/redis';

export const hashtagGrowthQueue = new Queue('hashtag-growth', {
  connection: redis,
});
