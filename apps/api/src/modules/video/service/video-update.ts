import { eq } from 'drizzle-orm';
import db from '@metube/db';
import { IEditVideoSchemaDto } from '@metube/dto';
import { Transaction } from '@type';
import {
  videos,
  videoFile,
  videoSettings,
  videoPublished,
  videoToHashtag,
} from '../entities';
import { hashtagGrowthQueue } from './hashtagGrowthQueue';
import { addRelatedHashtags, decrementCategoryVideoCount, incrementCategoryVideoCount, linkHashtagsToVideo } from './video-create';


const ensureVideoExists = async (tx: Transaction, videoId: string) => {
  const video = await tx.select().from(videos).where(eq(videos.id, videoId)).limit(1);
  if (!video.length) throw new Error('Video not found');
  return video[0];
};

export const updateVideo = async (input: IEditVideoSchemaDto) => {
  const videoId = input.id;
  console.log("🚀 ~ updateVideo ~ videoId:", videoId)
  try {

    return await db.transaction(async (tx) => {
      const existingVideo = await ensureVideoExists(tx, videoId);
      await tx
        .update(videos)
        .set({
          ...input,
        })
        .where(eq(videos.id, videoId));

      await tx.delete(videoFile).where(eq(videoFile.videoId, videoId));
      const values = input.videoFiles.map((file) => ({
        ...file,
        videoId,
        fileUrl: String(file.fileUrl),
      }));
      await tx.insert(videoFile).values(values);
      await tx
        .update(videoSettings)
        .set({
          ...input.videoSettings,
        })
        .where(eq(videoSettings.videoId, videoId));

      const publishedExists = await tx
        .select()
        .from(videoPublished)
        .where(eq(videoPublished.videoId, videoId))
        .limit(1);

      if (input.videoPublished) {
        const publishedData = {
          ...input.videoPublished,
          publishedAt: new Date(input.videoPublished.publishedAt),
          videoId,
        };
        if (publishedExists.length) {
          await tx
            .update(videoPublished)
            .set(publishedData)
            .where(eq(videoPublished.videoId, videoId));
        } else {
          await tx.insert(videoPublished).values(publishedData);
        }
      } else if (publishedExists.length) {
        await tx.delete(videoPublished).where(eq(videoPublished.videoId, videoId));
      }

      await tx.delete(videoToHashtag).where(eq(videoToHashtag.videoId, videoId));
      const linkedHashtags = await linkHashtagsToVideo(tx, input.hashtags, videoId);
      const hashtagIds = linkedHashtags?.map((h) => h.hashtagId) ?? [];
      if (hashtagIds.length) {
        await hashtagGrowthQueue.add('update-growth', { hashtagIds });
        if (hashtagIds.length > 1) {
          await addRelatedHashtags(tx, hashtagIds);
        }
      }
      if (input.categoryId && input.categoryId !== existingVideo.categoryId) {
        if (existingVideo.categoryId) {
          await decrementCategoryVideoCount(tx, existingVideo.categoryId);
        }
        if (input.categoryId) {
          await incrementCategoryVideoCount(tx, input.categoryId);
        }
      }
      const updatedVideo = await tx.select().from(videos).where(eq(videos.id, videoId)).limit(1);
      return updatedVideo[0];
    });
  } catch (error) {
    throw new Error(`Failed to update video: ${error}`);
  }
};
