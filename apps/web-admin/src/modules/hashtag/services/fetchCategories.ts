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

export async function fetchAllHashtag({
  pagination,
  columnFilters,
  globalFilter,
  sorting,
}: FetchAllStaffParams) {
  const getColumnFilterValue = (id: string, defaultValue: string) =>
    (columnFilters.find((filter) => filter.id === id)?.value as string) ||
    defaultValue;
  const isFeaturedFilter = getColumnFilterValue("isFeatured", "all") as "true" | "false" | "all";
  const isStatusFilter = getColumnFilterValue("status", "ALL") as "ACTIVE" | "BANNED" | "ALL";
  const queryParams = {
    status: isStatusFilter,
    isFeatured: isFeaturedFilter,
    limit: pagination.pageSize,
    page: pagination.pageIndex + 1,
    search: globalFilter || "",
    sortBy: sorting[0]?.id,
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
    manuallySetTrending: "all" as "true" | "false" | "all",
  };
  const result = await trpcClient.hashtag.getList.query(queryParams);
  return {
    data: result?.data,
    total: result.pagination.totalItems,
  };
}
