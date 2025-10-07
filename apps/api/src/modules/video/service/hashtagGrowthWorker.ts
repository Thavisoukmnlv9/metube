import { Worker } from 'bullmq';
import { count, eq, sql } from 'drizzle-orm';
import db from '@metube/db';
import { hashtagGrowthHistory, hashtags } from '../../hashtag/entities';
import { redis } from '../../../config/redis';
import { videoToHashtag } from '../entities';

const hashtagGrowthWorker = new Worker(
    'hashtag-growth',
    async (job) => {
        const { hashtagIds } = job.data;
        if (!Array.isArray(hashtagIds)) return;
        const now = new Date();
        for (const hashtagId of hashtagIds) {
            try {
                const result = await db
                    .select({ count: count() })
                    .from(videoToHashtag)
                    .where(sql`hashtag_id = ${hashtagId}`);
                const videoCount = result[0]?.count || 0;
                await db.update(hashtags).set({
                    lastUsedAt: now,
                }).where(eq(hashtags.id, hashtagId));
                await db
                    .insert(hashtagGrowthHistory)
                    .values({
                        hashtagId,
                        recordedAt: now,
                        videoCount,
                    });
            } catch (error) {
                console.error(`Failed to process hashtag ${hashtagId}`, error);
            }
        }
    },
    { connection: redis }
);

hashtagGrowthWorker.on('completed', (job) => {
    console.log(`✅ Job ${job.id} done`);
});

hashtagGrowthWorker.on('failed', (job, err) => {
    console.error(`❌ Job ${job?.id} failed:`, err);
});

export default hashtagGrowthWorker;




