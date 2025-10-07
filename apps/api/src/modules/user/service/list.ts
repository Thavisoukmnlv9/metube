import drizzleDb from '@metube/db';
import { and, eq, ilike, isNotNull, or, SQL } from 'drizzle-orm';
import { user } from '../entities';
import { IListUserRequestDto, IListUserResponseDto } from '@metube/dto';
import { withCount, withPagination, withSorter } from '../../../common/dynamic-query-func';

export async function listUsers(input: IListUserRequestDto): Promise<IListUserResponseDto> {
  try {
    const conditional: (SQL<unknown> | undefined)[] = [eq(user.role, 'user')];

    if (input.search) {
      conditional.push(
        or(ilike(user.email, `%${input.search}%`), ilike(user.name, `%${input.search}%`)),
      );
    }

    if (input.status && input.status !== 'all') {
      if (input.status === 'banned') {
        conditional.push(or(eq(user.banned, true), isNotNull(user.banExpires)));
      } else if (input.status === 'active') {
        conditional.push(eq(user.banned, false));
      }
    }

    let query = drizzleDb
      .select({
        id: user.id,
        image: user.image,
        name: user.name,
        email: user.email,
        banned: user.banned,
        banExpires: user.banExpires,
        joined: user.createdAt,
        lastActive: user.lastActiveAt,
      })
      .from(user)
      .where(and(...conditional))
      .$dynamic();

    query = withPagination(query, { limit: input.limit, page: input.page });

    query = withSorter(query, {
      sortByKey: input.sortBy,
      sortOrder: input.sortOrder || 'asc',
      sortByMapping: {
        id: user.id,
        image: user.image,
        name: user.name,
        email: user.email,
        status: user.banned,
        joined: user.createdAt,
        lastActive: user.lastActiveAt,
      },
    });

    const [total, data] = await Promise.all([
      withCount(user, and(...conditional)),
      query.execute(),
    ]);

    return {
      totalItems: total,
      data: data.map(({ banned, image, lastActive, banExpires, ...val }) => ({
        ...val,
        channels: 0,
        subscribers: 0,
        videos: 0,
        status: banned || !!banExpires ? 'banned' : 'active',
        image: image || null,
        lastActive: lastActive || null,
      })),
    };
  } catch (error) {
    console.error('Error fetching all users:', error);
    throw error;
  }
}
