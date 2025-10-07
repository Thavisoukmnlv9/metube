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

export async function fetchAllStaff({
  pagination,
  columnFilters,
  globalFilter,
  sorting,
}: FetchAllStaffParams) {
  const getColumnFilterValue = (id: string, defaultValue: string) =>
    (columnFilters.find((filter) => filter.id === id)?.value as string) ||
    defaultValue;

  const roleFilter = getColumnFilterValue("role", "all");
  const statusFilter = getColumnFilterValue("isActive", "all") as
    | "active"
    | "inactive"
    | "all";

  const queryParams = {
    role: roleFilter === "all" ? "" : roleFilter,
    status: statusFilter,
    limit: pagination.pageSize,
    page: pagination.pageIndex + 1,
    search: globalFilter || "",
    sortBy: sorting[0]?.id,
    sortOrder: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
  };

  const result = await trpcClient.staff.list.query(queryParams);

  return {
    data: result.data,
    total: result.pagination.totalItems,
  };
}
