import { IListStaffRequestDto } from '@metube/dto';
import { and, eq, ilike, isNull, or, SQL } from 'drizzle-orm';
import { user } from '../../user/entities';
import drizzleDb from '@metube/db';
import { withCount, withPagination, withSorter } from '../../../common/dynamic-query-func';
import { getSuccessResponse } from '@metube/utils';
import { roles } from '../../role/entities';

export const listStaff = async (input: IListStaffRequestDto) => {
  const conditional: (SQL<unknown> | undefined)[] = [
    isNull(user.deletedAt),
    eq(user.role, 'staff'),
  ];

  if (input.search) {
    conditional.push(
      or(ilike(user.email, `%${input.search}%`), ilike(user.name, `%${input.search}%`)),
    );
  }

  if (input.role && input.role !== 'all') {
    conditional.push(eq(user.roleId, input.role));
  }

  if (input.status && input.status && input.status !== 'all' && input.status === 'inactive') {
    conditional.push(eq(user.banned, true));
  }

  let query = drizzleDb
    .select({
      id: user.id,
      image: user.image,
      name: user.name,
      email: user.email,
      roleId: roles.id,
      role: roles.name,
      lastActiveAt: user.lastActiveAt,
      isBanned: user.banned,
    })
    .from(user)
    .leftJoin(roles, eq(user.roleId, roles.id))
    .where(and(...conditional))
    .$dynamic();

  query = withPagination(query, { limit: input.limit, page: input.page });

  query = withSorter(query, {
    sortByKey: input.sortBy,
    sortOrder: input.sortOrder || 'asc',
    sortByMapping: {
      name: user.name,
      email: user.email,
      role: user.role,
      lastActiveAt: user.lastActiveAt,
      id: user.id,
    },
  });

  const [total, data] = await Promise.all([withCount(user, and(...conditional)), query.execute()]);

  return {
    ...getSuccessResponse(input.page, input.limit, total),
    data: data.map(({ isBanned, ...rest }) => ({ ...rest, isActive: !isBanned })),
  };
};
