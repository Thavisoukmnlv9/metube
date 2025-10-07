import { buildQueryPagination } from '../../../common/pagination';
import { comments } from '../entities';
import { user } from '../../user/entities';
import { videos } from '../../video/entities';
import { eq, isNull } from 'drizzle-orm';
import { channels } from '../../channel/entities';
import { IViewDetailCommentDto } from '@metube/dto';

export const fetchAdminViewCommentById = async (id: string) => {
  try {
    let where = [
      eq(comments.id, id),
      isNull(comments.deletedAt),
      isNull(videos.deletedAt),
      isNull(user.deletedAt),
    ];

    const [query] = (await buildQueryPagination({
      from: comments,
      select: {
        id: comments.id,
        content: comments.content,
        status: comments.status,
        flags: comments.flags,
        updatedAt: comments.updatedAt,
        createdAt: comments.createdAt,
        userId: user.id,
        userName: user.name,
        userImage: user.image,
        userEmail: user.email,
        videoId: videos.id,
        videoTitle: videos.title,
        videoThumbnailUrl: videos.thumbnailUrl,
        likeCount: comments.likeCount,
        commentCount: comments.commentCount,
        disLikeCount: comments.disLikeCount,
        channelId: channels.id,
        channelImage: channels.channelImage,
        channelName: channels.channelName,
      },
      joins: [
        {
          table: user,
          on: eq(comments.userId, user.id),
          type: 'inner',
        },
        {
          table: videos,
          on: eq(comments.videoId, videos.id),
          type: 'inner',
        },
        {
          table: channels,
          on: eq(videos.channelId, channels.id),
          type: 'inner',
        },
      ],
      where,
      page: 1,
      limit: 1,
    })) as IViewDetailCommentDto[];

    return query;
  } catch (error) {
    console.error('Failed to fetch comment view for admin:', error);
    throw new Error('Unable to fetch comment');
  }
};
