import { trpcClient } from "@/libs/trpc-client";

import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

interface IFetchAllChannelParams {
  pagination: PaginationState;
  columnFilters: ColumnFiltersState;
  globalFilter: string;
  sorting: SortingState;
}
export const fetchAllChannel = async ({
  pagination,
  columnFilters,
  globalFilter,
  sorting,
}: IFetchAllChannelParams) => {

  const queryParams = {
    search: globalFilter || "",
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    sortBy: "createdAt",
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
    // verify: input.verify,
    // status: input.status,
    // strike: input.strike,
    // subscriber: input.subscriber,
    // contentType: input.contentType,
    // createdAt: input.createdAt,
  };
  const result = await trpcClient.channel.fetchAll.query(queryParams);
  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
};
