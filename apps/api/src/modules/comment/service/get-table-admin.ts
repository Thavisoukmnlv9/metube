import { ICommentAdminPaginationDto } from '@metube/dto';
import { comments } from '../entities';
import { AnyColumn, eq, ilike, isNull, or } from 'drizzle-orm';
import { videos } from '../../video/entities';
import { buildQueryPagination } from '../../../common/pagination';
import { getSuccessResponse } from '@metube/utils';
import { countRowsWithJoins } from '../../../common/count-row-join';
import { user } from '../../user/entities';

const columnMap: Record<string, AnyColumn> = {
  id: comments.id,
  content: comments.content,
  username: user.name,
  image: user.image,
  likeCount: comments.likeCount,
  disLikeCount: comments.disLikeCount,
  commentCount: comments.commentCount,
  createdAt: comments.createdAt,
  flags: comments.flags,
};

export const getPaginatedComments = async ({
  page,
  limit,
  search,
  sortOrder = 'asc',
  sortBy,
  status,
}: ICommentAdminPaginationDto) => {
  try {
    let where = [isNull(comments.deletedAt), isNull(videos.deletedAt), isNull(user.deletedAt)];

    if (search) {
      const searchFilter = or(
        ilike(comments.content, `%${search}%`),
        ilike(user.name, `%${search}%`),
        ilike(videos.title, `%${search}%`),
      );
      if (searchFilter) where.push(searchFilter);
    }

    if (status) where.push(eq(comments.status, status));

    const orderBy = [
      {
        column: columnMap[sortBy] ?? comments.createdAt,
        direction: sortOrder === 'desc' ? ('desc' as const) : ('asc' as const),
      },
    ];

    const query = buildQueryPagination({
      from: comments,
      select: {
        id: comments.id,
        content: comments.content,
        status: comments.status,
        createdAt: comments.createdAt,
        flags: comments.flags,
        name: user.name,
        image: user.image,
        thumbnailUrl: videos.thumbnailUrl,
        title: videos.title,
        likeCount: comments.likeCount,
        commentCount: comments.commentCount,
        disLikeCount: comments.disLikeCount,
        email: user.email,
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
      ],
      where,
      orderBy,
      page,
      limit,
    });

    const count = await countRowsWithJoins({
      baseTable: comments,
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
      ],
      where,
    });

    const [total, data] = await Promise.all([count, query.execute()]);

    return {
      ...getSuccessResponse(page, limit, total),
      data,
    };
  } catch (error) {
    console.error('Failed to fetch comments:', error);
    throw new Error('Unable to fetch comments');
  }
};
