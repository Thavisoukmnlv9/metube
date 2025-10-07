import { trpcClient } from "@/libs/trpc-client";
import type { IListCategoriesRequestDto } from "@metube/dto";

export async function fetchCategories({
  limit,
  page,
  search,
  sortBy,
  sortOrder,
  isFeatured
}: IListCategoriesRequestDto) {
  const result = await trpcClient.category.getList.query({
    limit,
    page,
    search,
    sortBy,
    sortOrder,
    isFeatured
  });
  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
}
