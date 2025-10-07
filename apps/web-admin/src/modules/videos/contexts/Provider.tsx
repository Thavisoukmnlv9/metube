import { useState, type PropsWithChildren } from "react";
import { useTableSearchParams } from 'tanstack-table-search-params';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type { IListVideosDto } from "@metube/dto";
import { useDialogState } from '@metube/ui';

import { videoRoute } from '../routes';
import { VideoContext, type VideoDialogType } from "./Context";
import { fetchAllVideos } from "../services/fetchVideos";

export default function VideoProvider({ children }: PropsWithChildren) {
  const [open, setOpen] = useDialogState<VideoDialogType>(null);
  const [currentRow, setCurrentRow] = useState<IListVideosDto | null>(null);

  const navigate = videoRoute.useNavigate();
  const query = videoRoute.useSearch();

  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: videoRoute.path,
  });
  const tableQuery = useQuery({
    queryKey: [
      "listVideo",
      stateAndOnChanges.state.columnFilters,
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
    ],
    queryFn: () =>
      fetchAllVideos({
        columnFilters: stateAndOnChanges.state.columnFilters,
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
      }),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });
  return (
    <VideoContext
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
    </VideoContext>
  );
}
