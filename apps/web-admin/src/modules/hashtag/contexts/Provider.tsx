import { useState, type PropsWithChildren } from "react";
import { useTableSearchParams } from 'tanstack-table-search-params';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type { IListHashtagDto } from "@metube/dto";
import { useDialogState } from '@metube/ui';

import { hashtagRoute } from '../routes';
import { HashtagContext, type HashtagDialogType } from "./Context";
import { fetchAllHashtag } from "../services/fetchCategories";

export default function HashtagProvider({ children }: PropsWithChildren) {
  const [open, setOpen] = useDialogState<HashtagDialogType>(null);
  const [currentRow, setCurrentRow] = useState<IListHashtagDto | null>(null);

  const navigate = hashtagRoute.useNavigate();
  const query = hashtagRoute.useSearch();

  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: hashtagRoute.path,
  });
  const tableQuery = useQuery({
    queryKey: [
      "listCategory",
      stateAndOnChanges.state.columnFilters,
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
    ],
    queryFn: () =>
      fetchAllHashtag({
        columnFilters: stateAndOnChanges.state.columnFilters,
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
      }),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });
  return (
    <HashtagContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        tableQuery,
        stateAndOnChanges,
      }}
    >
      {children}
    </HashtagContext>
  );
}
