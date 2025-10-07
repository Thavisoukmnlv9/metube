import { useDialogState } from "@metube/ui";
import { UserContext, type UserDialogType } from "./Context";
import { useState, type PropsWithChildren } from "react";
import type { IListUserDto } from "@metube/dto";
import { useTableSearchParams } from "tanstack-table-search-params";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { userRoute } from "../routes";
import { fetchAllUsers } from "../services/fetchAllUsers";

export default function UserProvider({ children }: PropsWithChildren) {
  const [open, setOpen] = useDialogState<UserDialogType>(null);
  const [currentRow, setCurrentRow] = useState<IListUserDto | null>(null);

  const searchParams = userRoute.useSearch() as {
    tab?: "active" | "banned" | "all";
  };

  const navigate = userRoute.useNavigate();
  const query = userRoute.useSearch();

  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: userRoute.path,
  });

  const tableQuery = useQuery({
    queryKey: [
      "listUser",
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
      searchParams.tab,
    ],
    queryFn: () =>
      fetchAllUsers({
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
        status: searchParams.tab || "all",
      }),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });

  return (
    <UserContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        tableQuery,
        status: searchParams.tab || "all",
        stateAndOnChanges,
      }}
    >
      {children}
    </UserContext>
  );
}
