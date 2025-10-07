import { IListVideosRequestDto } from '@metube/dto';
import { and, eq, ilike, isNull, or, SQL } from 'drizzle-orm';
import drizzleDb from '@metube/db';
import { withCount, withPagination, withSorter } from '../../../common/dynamic-query-func';
import { getSuccessResponse, toDMYForClient } from '@metube/utils';
import { videoFile, videoPublished, videos, videoSettings, videoStats, videoToHashtag } from '../entities';
import { channels } from '../../channel/entities';
import { hashtags } from '../../hashtag/entities';
import { groupBy, uniqBy } from 'lodash';

export async function getVideosList(input: IListVideosRequestDto) {
  try {
    const conditional: (SQL<unknown> | undefined)[] = [isNull(videos.deletedAt)];
    if (input.search) {
      conditional.push(or(ilike(videos.title, `%${input.search}%`)));
    }
    let query = drizzleDb
      .select({
        id: videos.id,
        title: videos.title,
        description: videos.description,
        videoType: videos.videoType,
        categoryId: videos.categoryId,
        channelId: videos.channelId,
        countryCode: videos.countryCode,
        durationInMinutes: videos.durationInMinutes,
        durationInSeconds: videos.durationInSeconds,
        thumbnailUrl: videos.thumbnailUrl,
        uploadDate: videos.createdAt,
        channel: channels.channel,
        channelImage: channels.channelImage,
        viewCount: videoStats.viewCount,
        likeCount: videoStats.likeCount,
        dislikeCount: videoStats.dislikeCount,
        shareCount: videoStats.shareCount,
        commentCount: videoStats.commentCount,
        publishedAt: videoPublished.publishedAt,
        isScheduled: videoPublished.status,
        privacy: videoSettings.privacy,
        commentSetting: videoSettings.commentSetting,
        licenseRights: videoSettings.licenseRights,
        audience: videoSettings.audience,
        allowEmbedding: videoSettings.allowEmbedding,
        publishToSubscriberFeed: videoSettings.publishToSubscriberFeed,
        videoStatus: videoSettings.videoStatus,
        sourceType: videos.sourceType,
        fileUrl: videoFile.fileUrl,
        quality: videoFile.quality,
        format: videoFile.format,
        hashtagId: videoToHashtag.hashtagId,
        hashtagName: hashtags.name,
      })
      .from(videos)
      .leftJoin(channels, eq(videos.channelId, channels.id))
      .leftJoin(videoStats, eq(videos.id, videoStats.videoId))
      .leftJoin(videoPublished, eq(videos.id, videoPublished.videoId))
      .leftJoin(videoSettings, eq(videos.id, videoSettings.videoId))
      .leftJoin(videoFile, eq(videos.id, videoFile.videoId))
      .leftJoin(videoToHashtag, eq(videos.id, videoToHashtag.videoId))
      .leftJoin(hashtags, eq(videoToHashtag.hashtagId, hashtags.id))
      .where(and(...conditional))
      .$dynamic();

    query = withPagination(query, { limit: input.limit, page: input.page });
    query = withSorter(query, {
      sortByKey: input.sortBy,
      sortOrder: input.sortOrder || 'asc',
      sortByMapping: {
        title: videos.title,
        id: videos.id,
        viewCount: videoStats.viewCount,
        likeCount: videoStats.likeCount,
        publishedAt: videoPublished.publishedAt,
        channel: channels.channel,
        channelImage: channels.channelImage,
        durationInMinutes: videos.durationInMinutes,
        durationInSeconds: videos.durationInSeconds,
        thumbnailUrl: videos.thumbnailUrl,
        videoStatus: videoSettings.videoStatus,
      },
    });

    const [total, rawData] = await Promise.all([
      withCount(videos, and(...conditional)),
      query.execute(),
    ]);
    const grouped = groupBy(rawData, 'id');
    const data = Object.entries(grouped).map(([videoId, entries]) => {
      const video = entries[0];
      const hashtags = entries
        .filter((entry) => entry.hashtagId && entry.hashtagName)
        .map((entry) => entry.hashtagName)
        .join(',');
      const videoFiles = uniqBy(
        entries
          .filter((item) => item.fileUrl)
          .map((item) => ({
            fileUrl: item.fileUrl,
            quality: item.quality,
            format: item.format,
          })),
        (f) => `${f.fileUrl}-${f.quality}-${f.format}`
      );
      return {
        id: video.id,
        title: video.title,
        description: video.description,
        videoType: video.videoType,
        categoryId: video.categoryId,
        channelId: video.channelId,
        countryCode: video.countryCode,
        sourceType: video.sourceType,
        videoSettings: {
          privacy: video.privacy,
          commentSetting: video.commentSetting,
          licenseRights: video.licenseRights,
          audience: video.audience,
          allowEmbedding: video.allowEmbedding,
          publishToSubscriberFeed: video.publishToSubscriberFeed,
          videoStatus: video.videoStatus,
        },
        videoPublished: {
          publishedAt: video.publishedAt,
          isScheduled: video.isScheduled,
        },
        durationInMinutes: video.durationInMinutes,
        durationInSeconds: video.durationInSeconds,
        thumbnailUrl: video.thumbnailUrl,
        uploadDate: video.uploadDate,
        channel: {
          channel: video.channel || '',
          channelImage: video.channelImage,
        },
        videoStats: {
          viewCount: video.viewCount,
          likeCount: video.likeCount,
          shareCount: video.shareCount,
          commentCount: video.commentCount,
          dislikeCount: video.dislikeCount,
        },
        videoFiles,
        hashtags,
      };
    });
    return {
      ...getSuccessResponse(input.page, input.limit, total),
      data,
    };
  } catch (err) {
    throw err;
  }
}
