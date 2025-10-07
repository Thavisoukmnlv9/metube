import { IListHashtagRequestDto } from '@metube/dto';
import { and, eq, ilike, sql } from 'drizzle-orm';
import drizzleDb from '@metube/db';
import { getSuccessResponse } from '@metube/utils';
import { hashtags } from '../entities';

export async function getHashtags(input: IListHashtagRequestDto) {
  try {
    const {
      search = '',
      sortBy = 'created_at',
      sortOrder = 'asc',
      page = 1,
      limit = 10,
      status,
    } = input;
    const offset = (page - 1) * limit;

    const conditions = [];
    if (search) {
      conditions.push(ilike(hashtags.name, `%${search}%`));
    }

    if (status !== 'ALL') {
      conditions.push(eq(sql`h.status`, status));
    }

    const whereClause = and(...(conditions.length > 0 ? conditions : [sql`TRUE`]));

    const allowedSortColumns = new Set([
      'created_at', 'name', 'lastUsed', 'countTotal', 'count7Days',
      'count30Days', 'growthRate7Days', 'growthRate30Days',
      'trending7Days', 'trending30Days', 'isFeatured', 'latestTrendingRank'
    ]);
    const sortColumn = allowedSortColumns.has(sortBy) ? sortBy : 'created_at';
    const sortDirection = sortOrder.toLowerCase() === 'asc' ? 'ASC' : 'DESC';

    const orderBy = (() => {
      switch (sortColumn) {
        case 'name': return `h.name ${sortDirection}`;
        case 'lastUsed': return `"lastUsed" ${sortDirection}`;
        case 'countTotal': return `"countTotal" ${sortDirection}`;
        case 'count7Days': return `"count7Days" ${sortDirection}`;
        case 'count30Days': return `"count30Days" ${sortDirection}`;
        case 'growthRate7Days': return `"growthRate7Days" ${sortDirection}`;
        case 'growthRate30Days': return `"growthRate30Days" ${sortDirection}`;
        case 'trending7Days': return `"trending7Days" ${sortDirection}`;
        case 'trending30Days': return `"trending30Days" ${sortDirection}`;
        case 'isFeatured': return `"isFeatured" ${sortDirection}`;
        case 'latestTrendingRank': return `"latestTrendingRank" ${sortDirection}`;
        case 'created_at':
        default: return `h.created_at ${sortDirection}`;
      }
    })();

    // Total count query with alias 'h' properly defined
    const totalResult = await drizzleDb.execute(sql`
      SELECT COUNT(*)::int AS total
      FROM hashtags AS h
      WHERE ${whereClause}
    `);
    const total = totalResult[0]?.total ?? 0;

    // Main data query with alias 'h' properly defined
    const dataResult = await drizzleDb.execute(sql`
      SELECT
        h.id,
        h.name,
        h.status,
        h.is_featured AS "isFeatured",
        h.manually_set_trending AS "manuallySetTrending",
        COALESCE(h.last_used_at, NOW()) AS "lastUsed",
        COUNT(vth.video_id)::int AS "countTotal",
        (
          SELECT COUNT(*)::int
          FROM video_to_hashtag vth7
          WHERE vth7.hashtag_id = h.id
          AND vth7.created_at >= NOW() - INTERVAL '7 days'
        ) AS "count7Days",

        (
          SELECT COUNT(*)::int
          FROM video_to_hashtag vth30
          WHERE vth30.hashtag_id = h.id
          AND vth30.created_at >= NOW() - INTERVAL '30 days'
        ) AS "count30Days",

        ROUND((
          (
            SELECT COUNT(*)::float
            FROM video_to_hashtag vth7
            WHERE vth7.hashtag_id = h.id
            AND vth7.created_at >= NOW() - INTERVAL '7 days'
          ) / 7 * 100
        )::numeric, 2) AS "growthRate7Days",

        ROUND((
          (
            SELECT COUNT(*)::float
            FROM video_to_hashtag vth30
            WHERE vth30.hashtag_id = h.id
            AND vth30.created_at >= NOW() - INTERVAL '30 days'
          ) / 30 * 100
        )::numeric, 2) AS "growthRate30Days",

        CASE
          WHEN COUNT(vth.video_id) = 0 THEN 0
          ELSE ROUND((
            (
              SELECT COUNT(*)::float
              FROM video_to_hashtag vth7
              WHERE vth7.hashtag_id = h.id
              AND vth7.created_at >= NOW() - INTERVAL '7 days'
            ) / COUNT(vth.video_id)
          )::numeric, 2)
        END AS "trending7Days",

        CASE
          WHEN COUNT(vth.video_id) = 0 THEN 0
          ELSE ROUND((
            (
              SELECT COUNT(*)::float
              FROM video_to_hashtag vth30
              WHERE vth30.hashtag_id = h.id
              AND vth30.created_at >= NOW() - INTERVAL '30 days'
            ) / COUNT(vth.video_id)
          )::numeric, 2)
        END AS "trending30Days",

        -- Using hashtagGrowthHistory entity name for clarity, still raw SQL for latest record
        (
          SELECT hg.trending_rank
          FROM hashtag_growth_history hg
          WHERE hg.hashtag_id = h.id
          ORDER BY hg.recorded_at DESC
          LIMIT 1
        ) AS "latestTrendingRank",

        (
          SELECT hg.growth_rate
          FROM hashtag_growth_history hg
          WHERE hg.hashtag_id = h.id
          ORDER BY hg.recorded_at DESC
          LIMIT 1
        ) AS "latestGrowthRate",

        (
          SELECT hg.recorded_at
          FROM hashtag_growth_history hg
          WHERE hg.hashtag_id = h.id
          ORDER BY hg.recorded_at DESC
          LIMIT 1
        ) AS "latestRecordedAt"

      FROM hashtags AS h
      LEFT JOIN video_to_hashtag vth ON vth.hashtag_id = h.id
      WHERE ${whereClause}
      GROUP BY h.id
      ORDER BY ${sql.raw(orderBy)}
      LIMIT ${limit}
      OFFSET ${offset}
    `);

    return {
      ...getSuccessResponse(page, limit, total),
      data: dataResult,
    };
  } catch (err) {
    console.error('Error in getHashtags:', err);
    throw err;
  }
}
