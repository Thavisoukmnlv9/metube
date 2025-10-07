import { useDialogState } from "@metube/ui";
import { StaffContext, type StaffDialogType } from "./Context";
import { useState, type PropsWithChildren } from "react";
import type { IListStaffDto } from "@metube/dto";
import { staffRoute } from "../routes";
import { useTableSearchParams } from "tanstack-table-search-params";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchAllStaff } from "../services/fetchAllStaff";
import { trpcClient } from "@/libs/trpc-client";

export default function StaffProvider({
  children,
}: Readonly<PropsWithChildren>) {
  const [open, setOpen] = useDialogState<StaffDialogType>(null);
  const [currentRow, setCurrentRow] = useState<IListStaffDto | null>(null);

  const navigate = staffRoute.useNavigate();
  const query = staffRoute.useSearch();

  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: staffRoute.path,
  });

  const tableQuery = useQuery({
    queryKey: [
      "listStaff",
      stateAndOnChanges.state.columnFilters,
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
    ],
    queryFn: () =>
      fetchAllStaff({
        columnFilters: stateAndOnChanges.state.columnFilters,
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
      }),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });

  const roleQuery = useQuery({
    queryKey: ["role"],
    queryFn: () => trpcClient.role.list.query(),
    initialData: [],
    placeholderData: keepPreviousData,
  });

  return (
    <StaffContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        tableQuery,
        stateAndOnChanges,
        roleQuery,
      }}
    >
      {children}
    </StaffContext>
  );
}
