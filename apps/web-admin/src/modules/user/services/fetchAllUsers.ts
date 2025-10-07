import { trpcClient } from "@/libs/trpc-client";
import type { IListUserRequestDto } from "@metube/dto";
import type { PaginationState, SortingState } from "@tanstack/react-table";

interface FetchAllUsersParams {
  pagination: PaginationState;
  globalFilter: string;
  sorting: SortingState;
  status: "all" | "active" | "banned";
}

export async function fetchAllUsers({
  pagination,
  globalFilter,
  sorting,
  status,
}: FetchAllUsersParams) {
  const queryParams: IListUserRequestDto = {
    status: status || "all",
    limit: pagination.pageSize,
    page: pagination.pageIndex + 1,
    search: globalFilter || "",
    sortBy: sorting[0]?.id,
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
  };

  const result = await trpcClient.user.list.query(queryParams);

  return {
    data: result.data,
    total: result.totalItems,
  };
}
