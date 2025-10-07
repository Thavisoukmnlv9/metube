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

export async function fetchAllVideos({
  pagination,
  globalFilter,
  sorting,
}: FetchAllStaffParams) {
  const queryParams = {
    limit: pagination.pageSize,
    page: pagination.pageIndex + 1,
    search: globalFilter || "",
    sortBy: sorting[0]?.id,
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
  };
  const result = await trpcClient.video.getList.query(queryParams);
  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
}
