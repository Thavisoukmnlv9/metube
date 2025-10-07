import { typesenseClient } from '@config';
import { ICreateVideoSchemaDto } from '@metube/dto';
import type { CollectionCreateSchema } from 'typesense/lib/Typesense/Collections';

export const videoCollectionSchema: CollectionCreateSchema = {
  name: 'videos',
  fields: [
    { name: 'id', type: 'string' },
    { name: 'title', type: 'string' },
    { name: 'description', type: 'string'},
    { name: 'videoType', type: 'string', facet: true },
    { name: 'categoryId', type: 'string', facet: true, optional: true },
    { name: 'channelId', type: 'string', facet: true },
    { name: 'countryCode', type: 'string', facet: true, optional: true },
    { name: 'thumbnailUrl', type: 'string', optional: true },
    { name: 'durationInMinutes', type: 'int32', optional: true },
    { name: 'durationInSeconds', type: 'int32' },
    { name: 'createdAt', type: 'int64' },
  ],
  default_sorting_field: 'createdAt',
};
function buildVideoRecord(videoId: string, video: ICreateVideoSchemaDto) {
  return {
    id: videoId,
    title: video.title,
    description: video.description ?? video.title,
    videoType: video.videoType,
    categoryId: video.categoryId ?? null,
    channelId: video.channelId,
    countryCode: video.countryCode ?? null,
    thumbnailUrl: video.thumbnailUrl ?? '',
    durationInMinutes: video.durationInMinutes ?? null,
    durationInSeconds: video.durationInSeconds,
    createdAt: new Date().getTime(),
  };
}

async function withRetry<T>(
  operation: () => Promise<T>,
  maxAttempts: number = 3,
  delayMs: number = 1000,
): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (err: any) {
      if (err?.httpStatus === 503 && attempt < maxAttempts) {
        console.log(`⚠️ 503 error, retrying (${attempt}/${maxAttempts}) after ${delayMs}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }
      throw err;
    }
  }
  throw new Error('Retry logic failed unexpectedly');
}

async function ensureVideoCollectionExists(): Promise<void> {
  try {
    const collection = await withRetry(() => typesenseClient.collections('videos').retrieve());
    const hasDescriptionField = collection.fields.some((field: any) => field.name === 'description');
    if (!hasDescriptionField) {
      await withRetry(() => typesenseClient.collections('videos').delete());
      await withRetry(() => typesenseClient.collections().create(videoCollectionSchema));
    } else {
      console.log('✅ `videos` collection exists with correct schema');
    }
  } catch (err: any) {
    if (err?.httpStatus === 404 || (err?.message && err.message.includes('Not Found'))) {
      await withRetry(() => typesenseClient.collections().create(videoCollectionSchema));
    } else {
      throw err;
    }
  }
}

async function indexDocumentToTypesense(record: Record<string, any>) {
  const result = await withRetry(() =>
    typesenseClient
      .collections('videos')
      .documents()
      .upsert(record),
  );
  console.log('✅ Indexed video in Typesense:', result);
}

export async function indexVideoInTypesense({
  videoId,
  video,
}: {
  videoId: string;
  video: ICreateVideoSchemaDto;
}) {
  try {
    await ensureVideoCollectionExists();
    const record = buildVideoRecord(videoId, video);
    await indexDocumentToTypesense(record);
  } catch (err) {
    console.error('❌ Typesense indexing failed:', err);
  }
}