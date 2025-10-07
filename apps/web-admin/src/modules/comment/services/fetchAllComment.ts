import { trpcClient } from "@/libs/trpc-client";
import type { ICommentStatus } from "@metube/dto";
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

interface IFetchAllCommentParams {
  pagination: PaginationState;
  columnFilters: ColumnFiltersState;
  globalFilter: string;
  sorting: SortingState;
  status: ICommentStatus | undefined;
}

export const fetchAllComment = async ({
  pagination,
  globalFilter,
  sorting,
  status,
}: IFetchAllCommentParams) => {
  let sort = sorting[0]?.id;
  if (sort === "user") sort = "name";
  if (sort === "video") sort = "title";
  if (sort === "engagement") sort = "likeCount";

  const queryParams = {
    search: globalFilter || "",
    status,
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
    sortBy: sort,
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
  };

  const result =
    await trpcClient.comment.getPaginatedComments.query(queryParams);

  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
};
