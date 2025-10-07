import drizzleDb from '@metube/db';
import { sql } from 'drizzle-orm';
import { toDMYForClient } from '@metube/utils';


async function getHashtagTopCategories(id: string) {
  try {
    const rows = await drizzleDb.execute(
      sql`
      WITH hashtag_videos AS (
        SELECT v.category_id
        FROM video_to_hashtag vth
        JOIN videos v ON vth.video_id = v.id
        WHERE vth.hashtag_id = ${id}
      ),
      category_counts AS (
        SELECT
          c.id AS category_id,
          c.name AS category_name,
          COUNT(*) AS video_count
        FROM hashtag_videos hv
        JOIN categories c ON hv.category_id = c.id
        GROUP BY c.id, c.name
      ),
      total_count AS (
        SELECT SUM(video_count) AS total FROM category_counts
      )
      SELECT
        cc.category_name AS "categoryName",
        ROUND((cc.video_count::decimal / t.total) * 100, 0)::int AS percent
      FROM category_counts cc, total_count t
      ORDER BY cc.video_count DESC
      LIMIT 3;
    `
    );
    return {
      data: rows,
    };
  } catch (err) {
    throw err;
  }
}


async function detailHashtags(id: string) {
  try {
    const rows = await drizzleDb.execute(
      sql`
      SELECT
        h.id,
        h.name,
        h.last_used_at AS "lastUsed",
        h.is_featured AS "isFeatured",
        h.created_at AS "createdAt",
        h.status AS "status",
        h.last_used_at AS "lastUsed",
        COUNT(vth.video_id)::int AS "countTotal",
        ROUND((
          (
            SELECT COUNT(*)::float
            FROM video_to_hashtag vth7
            WHERE vth7.hashtag_id = h.id
              AND vth7.created_at >= NOW() - INTERVAL '7 days'
          ) / 7 * 100
        )::numeric, 2) AS "growthRate7Days"
      FROM hashtags h
      LEFT JOIN video_to_hashtag vth ON vth.hashtag_id = h.id
      WHERE h.id = ${id}
      GROUP BY h.id
    `
    );
    const data = rows[0];
    if (!data) {
      return { data: null };
    }
    return {
      data: {
        name: data.name,
        lastUsed: toDMYForClient(data.lastUsed),
        countTotal: data.countTotal,
        growthRate: data.growthRate7Days,
        isFeatured: data.isFeatured,
        createdAt: toDMYForClient(data.createdAt),
        status: data.status,
      }
    };
  } catch (err) {
    console.error('Error in detailHashtags:', err);
    throw err;
  }
}

async function getRelatedHashtags(id: string) {
  try {
    const rows = await drizzleDb.execute(
      sql`
      WITH target_videos AS (
        SELECT video_id
        FROM video_to_hashtag
        WHERE hashtag_id = ${id}
      ),
      related_hashtags AS (
        SELECT
          vth.hashtag_id,
          h.name AS hashtag_name,
          COUNT(*) AS shared_video_count
        FROM video_to_hashtag vth
        JOIN hashtags h ON vth.hashtag_id = h.id
        WHERE vth.video_id IN (SELECT video_id FROM target_videos)
          AND vth.hashtag_id != ${id}
        GROUP BY vth.hashtag_id, h.name
        ORDER BY shared_video_count DESC
        LIMIT 10
      )
      SELECT * FROM related_hashtags;
    `
    );
    return {
      data: rows,
    };
  } catch (err) {
    console.error('Error fetching related hashtags:', err);
    throw err;
  }
}

async function getHashtagUsageTrend(id: string) {
  try {
    const rows = await drizzleDb.execute(sql`
      SELECT
        TO_CHAR(vth.created_at::date, 'Mon DD') AS date,
        COUNT(*) AS count
      FROM video_to_hashtag vth
      WHERE vth.hashtag_id = ${id}
        AND vth.created_at >= CURRENT_DATE - INTERVAL '6 days'
      GROUP BY vth.created_at::date
      ORDER BY vth.created_at::date ASC
    `);
    console.log("🚀 ~ getHashtagUsageTrend ~ rows:", rows)

    // Create a map from the SQL result for fast lookup
    const trendMap = new Map<string, number>();
    rows.forEach((row: any) => {
      trendMap.set(row.date, Number(row.count));
    });

    // Generate the past 7 days' data
    const trendData: { date: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      // Ensure formatting matches the DB TO_CHAR('Mon DD') output
      const label = date.toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
      });

      trendData.push({
        date: label,
        count: trendMap.get(label) || 0,
      });
    }
    console.log("trendData", trendData)
    return { data: trendData };
  } catch (err) {
    throw err;
  }
}


export { getHashtagTopCategories, detailHashtags, getRelatedHashtags, getHashtagUsageTrend };