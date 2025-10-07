import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchAllUsers } from "../services/fetchAllUsers";

export function useUsersData({
  page,
  pageSize,
  role,
  search,
  sortBy,
  sortOrder,
  status,
}: {
  page: number;
  pageSize: number;
  search: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  status: "" | "active" | "banned";
  role: string;
}) {
  return useQuery({
    queryKey: [
      "users",
      page,
      pageSize,
      search,
      sortBy,
      sortOrder,
      status,
      role,
    ],
    queryFn: () =>
      fetchAllUsers({
        page,
        limit: pageSize,
        search,
        sortBy,
        sortOrder,
        role,
        status,
      }),
    placeholderData: keepPreviousData,
  });
}

useUsersData.isQueryHook = true;
