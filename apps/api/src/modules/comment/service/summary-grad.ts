import { eq, isNull } from 'drizzle-orm';
import { countRowsWithJoins } from '../../../common/count-row-join';
import { comments } from '../entities';
import { user } from '../../user/entities';
import { videos } from '../../video/entities';

const baseWhere = [isNull(comments.deletedAt), isNull(user.deletedAt), isNull(videos.deletedAt)];

const countByStatus = async (status?: 'FLAGGED' | 'SPAM') => {
  const where = status ? [...baseWhere, eq(comments.status, status)] : baseWhere;
  return countRowsWithJoins({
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
};

export const summaryGradComment = async () => {
  try {
    const [total, flagged, spam] = await Promise.all([
      countByStatus(),
      countByStatus('FLAGGED'),
      countByStatus('SPAM'),
    ]);

    return { total, flagged, spam };
  } catch (error) {
    console.error('Error counting comments:', error);
  }
};
