import { trpcClient } from "@/libs/trpc-client";
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

interface FetchAllStaffParams {
  pagination: PaginationState;
  columnFilters: ColumnFiltersState;
  globalFilter: string;
  sorting: SortingState;
}

export async function fetchAllCategories({
  pagination,
  columnFilters,
  globalFilter,
  sorting,
}: FetchAllStaffParams) {
  const getColumnFilterValue = (id: string, defaultValue: string) =>
    (columnFilters.find((filter) => filter.id === id)?.value as string) ||
    defaultValue;
  const isFeaturedFilter = getColumnFilterValue("isFeatured", "all") as "true" | "false" | "all";
  const queryParams = {
    isFeatured: isFeaturedFilter,
    limit: pagination.pageSize,
    page: pagination.pageIndex + 1,
    search: globalFilter || "",
    sortBy: sorting[0]?.id,
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
  };
  const result = await trpcClient.category.getList.query(queryParams);
  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
}

export async function fetchAllCategoriesCombobox() {
  const queryParams = {
    limit: 1000,
    page: 1,
    isFeatured: "all" as "true" | "false" | "all",
  };
  const result = await trpcClient.category.getListCombobox.query(queryParams);
  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
}

