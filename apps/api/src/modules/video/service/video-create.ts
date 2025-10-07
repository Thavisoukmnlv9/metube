import { eq, sql } from 'drizzle-orm';
import db from '@metube/db';
import { ICreateVideoSchemaDto } from '@metube/dto';
import { Transaction } from '@type';
import {
  videos,
  videoFile,
  videoSettings,
  videoPublished,
  videoToHashtag,
  videoStats,
} from '../entities';
import { hashtags, relatedHashtags } from '../../hashtag/entities';
import { categories } from '../../category/entities';
import { ensureExists } from '@common';
import { channels } from '../../channel/entities';
import { hashtagGrowthQueue } from './hashtagGrowthQueue';
import { indexVideoInTypesense } from './video-create-collection';
import { typesenseClient } from '@config';

export const createVideo = async (input: ICreateVideoSchemaDto) => {
  try {
    await ensureExists({ table: categories, column: categories.id, value: input.categoryId });
    await ensureExists({ table: channels, column: channels.id, value: input.channelId });
    return await db.transaction(async (tx) => {
      const newVideo = await createVideoRecord(tx, input);
      await addVideoFilesIfManualUpload(tx, input, newVideo.id);
      await addVideoSettings(tx, input, newVideo.id);
      await addVideoPublished(tx, input, newVideo.id);
      const linkedHashtags = await linkHashtagsToVideo(tx, input.hashtags, newVideo.id);
      const hashtagIds = linkedHashtags?.map((h) => h.hashtagId) ?? [];
      if (hashtagIds.length) {
        await hashtagGrowthQueue.add('update-growth', { hashtagIds });
        if (hashtagIds.length > 1) {
          await addRelatedHashtags(tx, hashtagIds);
        }
      }
      if (newVideo.categoryId) {
        await incrementCategoryVideoCount(tx, newVideo.categoryId);
      }
      await addVideoState(tx, newVideo.id);
      await indexVideoInTypesense({ videoId: newVideo.id, video: input });
      return newVideo;
    });
  } catch (error) {
    throw new Error(`Failed to create video: ${error}`);
  }
};

export const createVideoRecord = async (tx: Transaction, videoData: ICreateVideoSchemaDto) => {
  const result = await tx
    .insert(videos)
    .values({
      ...videoData,
    })
    .returning();
  return result[0];
};

export const addVideoFilesIfManualUpload = async (
  tx: Transaction,
  input: ICreateVideoSchemaDto,
  videoId: string,
) => {
  const values = input.videoFiles.map((file) => ({
    fileUrl: file.fileUrl,
    quality: file.quality,
    format: file.format,
    videoId,
  }));
  await tx.insert(videoFile).values(values as any);
};

export const addVideoSettings = async (tx: Transaction, input: ICreateVideoSchemaDto, videoId: string) => {
  const values = {
    ...input.videoSettings,
    videoId,
  };
  await tx.insert(videoSettings).values(values);
};

const addVideoPublished = async (
  tx: Transaction,
  input: ICreateVideoSchemaDto,
  videoId: string,
) => {
  if (!input.videoPublished) return;

  const values = {
    ...input.videoPublished,
    videoId,
    publishedAt: new Date(input.videoPublished.publishedAt),
  };
  await tx.insert(videoPublished).values(values);
};
const addVideoState = async (tx: Transaction, videoId: string) => {
  await tx.insert(videoStats).values({
    videoId,
    viewCount: 0,
    shareCount: 0,
    likeCount: 0,
    commentCount: 0,
    dislikeCount: 0,
  });
};

export const resolveHashtagId = async (tx: Transaction, hashtagName: string): Promise<string> => {
  const name = hashtagName.trim().toLowerCase();
  const existing = await tx.select().from(hashtags).where(eq(hashtags.name, name)).limit(1);
  if (existing.length > 0) {
    return existing[0].id;
  }
  const inserted = await tx.insert(hashtags).values({ name }).returning({ id: hashtags.id });
  return inserted[0].id;
};

export const linkHashtagsToVideo = async (
  tx: Transaction,
  hashtagsRaw: string | undefined,
  videoId: string,
) => {
  if (!hashtagsRaw) return;
  const names = hashtagsRaw
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 1 && tag.startsWith('#'));
  const hashtagIds = await Promise.all(names.map((name) => resolveHashtagId(tx, name)));
  const values = hashtagIds.map((hashtagId) => ({
    videoId,
    hashtagId,
  }));
  await tx.insert(videoToHashtag).values(values);
  return values;
};

export const incrementCategoryVideoCount = async (tx: Transaction, categoryId: string) => {
  await tx
    .update(categories)
    .set({
      videoCount: sql`${categories.videoCount} + 1`,
    })
    .where(eq(categories.id, categoryId));
};

export const decrementCategoryVideoCount = async (tx: Transaction, categoryId: string) => {
  await tx
    .update(categories)
    .set({
      videoCount: sql`${categories.videoCount} - 1`,
    })
    .where(eq(categories.id, categoryId));
};

export const addRelatedHashtags = async (
  tx: Transaction,
  hashtagIds: string[],
) => {
  if (hashtagIds.length < 2) return;
  for (let i = 0; i < hashtagIds.length; i++) {
    for (let j = i + 1; j < hashtagIds.length; j++) {
      const [sourceId, relatedId] = [hashtagIds[i], hashtagIds[j]];
      await tx
        .insert(relatedHashtags)
        .values({
          sourceHashtagId: sourceId,
          relatedHashtagId: relatedId,
          coOccurrenceCount: 1,
        })
        .onConflictDoUpdate({
          target: [relatedHashtags.sourceHashtagId, relatedHashtags.relatedHashtagId],
          set: {
            coOccurrenceCount: sql`${relatedHashtags.coOccurrenceCount} + 1`,
          },
        });
      await tx
        .insert(relatedHashtags)
        .values({
          sourceHashtagId: relatedId,
          relatedHashtagId: sourceId,
          coOccurrenceCount: 1,
        })
        .onConflictDoUpdate({
          target: [relatedHashtags.sourceHashtagId, relatedHashtags.relatedHashtagId],
          set: {
            coOccurrenceCount: sql`${relatedHashtags.coOccurrenceCount} + 1`,
          },
        });
    }
  }
};
