import { and, eq, ilike, isNull, or, SQL, sql } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';

import db from '@metube/db';
import { formatBoolean, getSuccessResponse, toDMYForClient } from '@metube/utils';
import { IListCategoriesRequestDto, IListCategoriesResponseDto } from '@metube/dto';

import { categories, categoryHierarchy } from '../entities/category.entity';

import { withCount, withPagination, withSorter } from '../../../common/dynamic-query-func';

export const getCategoryById = async (id: string) => {
  const result = await db.select().from(categories).where(eq(categories.id, id));
  return result[0];
};

export async function getCategories(
  input: IListCategoriesRequestDto,
): Promise<IListCategoriesResponseDto> {
  try {
    const isFeatured = formatBoolean(input.isFeatured);
    const conditions: (SQL<unknown> | undefined)[] = [isNull(categories.deletedAt)];
    if (typeof isFeatured === 'boolean') {
      conditions.push(eq(categories.isFeatured, isFeatured));
    }
    const parentCategories = alias(categories, 'parent_categories');

    if (input.search) {
      conditions.push(
        or(
          ilike(categories.name, `%${input.search}%`),
          ilike(categories.slug, `%${input.search}%`),
        ),
      );
    }

    let query = db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
        emoji: categories.emoji,
        videoCount: categories.videoCount,
        isFeatured: categories.isFeatured,
        createdAt: categories.createdAt,
        updatedAt: categories.updatedAt,
        deletedAt: categories.deletedAt,
        no: sql<number>`ROW_NUMBER() OVER (ORDER BY ${categories.createdAt} DESC)`.mapWith(Number),
        parentId: categoryHierarchy.parentId,
        parentName: parentCategories.name,
        description: categories.description,
      })
      .from(categories)
      .leftJoin(categoryHierarchy, eq(categories.id, categoryHierarchy.childId))
      .leftJoin(parentCategories, eq(categoryHierarchy.parentId, parentCategories.id))
      .where(and(...conditions))
      .$dynamic();

    query = withPagination(query, { limit: input.limit, page: input.page });

    query = withSorter(query, {
      sortByKey: input.sortBy,
      sortOrder: input.sortOrder || 'desc',
      sortByMapping: {
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
        videoCount: categories.videoCount,
        isFeatured: categories.isFeatured,
        createdAt: categories.createdAt,
        updatedAt: categories.updatedAt,
      },
    });
    const [total, data] = await Promise.all([
      withCount(categories, conditions.length > 0 ? and(...conditions) : undefined),
      query.execute(),
    ]);

    const normalizedData = data.map((item) => ({
      ...item,
      createdAt: toDMYForClient(item.createdAt),
      updatedAt: toDMYForClient(item.updatedAt),
      deletedAt: toDMYForClient(item.deletedAt),
      emoji: item.emoji ?? null,
      videoCount: item.videoCount ?? 0,
      isFeatured: item.isFeatured ?? false,
      description: item.description ?? null,
      parent:
        item.parentId && item.parentName ? { id: item.parentId, name: item.parentName } : null,
    }));

    return {
      ...getSuccessResponse(input.page, input.limit, total),
      data: normalizedData,
    };
  } catch (error) {
    console.error('getCategories Error:', error);
    throw new Error('Failed to fetch categories');
  }
}

export async function getCategoriesCombobox(input: IListCategoriesRequestDto) {
  try {
    const conditions = [];
    if (input.search) {
      conditions.push(
        or(
          ilike(categories.name, `%${input.search}%`),
          ilike(categories.slug, `%${input.search}%`),
        ),
      );
    }
    let query = db
      .select({
        id: categories.id,
        name: categories.name,
        slug: categories.slug,
        emoji: categories.emoji,
      })
      .from(categories)
      .$dynamic();
    query = withPagination(query, { limit: input.limit, page: input.page });
    const [total, data] = await Promise.all([
      withCount(categories, conditions.length > 0 ? and(...conditions) : undefined),
      query.execute(),
    ]);
    const normalizedData = data.map((item) => ({
      label: `${item.emoji} ${item.name}`,
      value: item.id,
    }));
    return {
      ...getSuccessResponse(input.page, input.limit, total),
      data: normalizedData,
    };
  } catch (error) {
    throw new Error('Failed to fetch categories');
  }
}
