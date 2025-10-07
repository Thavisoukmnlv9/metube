import { IGetUserComboboxDto } from '@metube/dto';
import { user } from '../entities';
import { buildQueryPagination } from '@common';
import { eq, ilike, isNull } from 'drizzle-orm';

export const getUserCombobox = async (input: IGetUserComboboxDto) => {
  try {
    let where = [isNull(user.deletedAt), eq(user.banned, false)];
    if (input.search) where.push(ilike(user.name, `%${input.search}%`));
    const query = await buildQueryPagination({
      from: user,
      limit: input.limit,
      page: input.offset,
      where,
      select: {
        value: user.id,
        name: user.name,
        email: user.email,
      },
    });

    return query.map((item) => ({
      value: item.value,
      label: `${item.name} (${item.email})`,
    }));
  } catch (error) {
    console.error('getUserCombobox Error:', error);
    throw new Error('Failed to fetch users');
  }
};
