import { ICommentPaginationDto } from '@metube/dto';
import { comments } from '../entities';
import { channels } from '../../channel/entities';
import { eq, isNull } from 'drizzle-orm';
import { buildQueryPagination } from '../../../common/pagination';
import { countRowsWithJoins } from '../../../common/count-row-join';
import { getSuccessResponse } from '@metube/utils';
import { user as users } from '../../user/entities';
export const getPaginatedVideoComments = async ({
  page,
  limit,
  sortOrder = 'asc',
  sortBy,
  videoId,
}: ICommentPaginationDto & { videoId: string }) => {
  try {
    const where = [
      eq(comments.videoId, videoId),
      isNull(comments.deletedAt),
      isNull(channels.deletedAt),
    ];

    const query = buildQueryPagination({
      from: comments,
      select: {
        id: comments.id,
        content: comments.content,
        username: channels.channel,
        like: comments.likeCount,
        disLike: comments.disLikeCount,
      },
      joins: [
        {
          table: channels,
          on: eq(comments.userId, users.id),
          type: 'inner',
        },
      ],
      where,
      // orderBy: {
      //   // column: sql`${comments[sortBy as keyof typeof comments]}`,
      //   direction: sortOrder,
      // },
      page,
      limit,
    });

    const count = await countRowsWithJoins({
      baseTable: comments,
      joins: [
        {
          table: channels,
          on: eq(comments.userId, users.id),
          type: 'inner',
        },
      ],
      where,
    });

    const [total, data] = await Promise.all([count, query.execute()]);

    return {
      ...getSuccessResponse(page, limit, total),
      data,
    };
  } catch (error) {
    console.error('Failed to fetch comments by video ID:', error);
    throw new Error('Unable to fetch comments');
  }
};
