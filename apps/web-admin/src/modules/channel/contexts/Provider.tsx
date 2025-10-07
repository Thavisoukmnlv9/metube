import { useState, type PropsWithChildren } from "react";
import { ChannelContext, type IChannelDialogType } from "./Context";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { channelRoute } from "../routes";
import { useTableSearchParams } from "tanstack-table-search-params";
import { fetchAllChannel } from "../services/fetchAllChannel";
import type { IListChannelDto } from "@metube/dto";
const ChannelProvider = ({ children }: PropsWithChildren) => {
  const navigate = channelRoute.useNavigate();
  const query = channelRoute.useSearch();
  const [open, setOpen] = useState<IChannelDialogType | null>(null);
  const [currentRow, setCurrentRow] = useState<IListChannelDto | null>(null);
  const [rowSelection, setRowSelection] = useState<Record<number, boolean>>({});
  const [selectIds, setSelectIds] = useState<string[]>([]);

  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: channelRoute.path,
  });

  const queryClient = useQueryClient();
  const handleResetCache = () => {
    queryClient.invalidateQueries({ queryKey: ["ChannelSummaryGrad"] });
  };
  // 🔄 Reset all state
  const resetState = () => {
    setOpen(null);
    setCurrentRow(null);
    setRowSelection({});
    setSelectIds([]);
    handleResetCache();
  };
  const tableQuery = useQuery({
    queryKey: [
      "listChannel",
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
      stateAndOnChanges.state.columnFilters,
    ],
    queryFn: () =>
      fetchAllChannel({
        columnFilters: stateAndOnChanges.state.columnFilters,
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
      }),

    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });

  return (
    <ChannelContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        rowSelection,
        setRowSelection,
        selectIds,
        setSelectIds,
        tableQuery,
        stateAndOnChanges,
        resetState,
      }}
    >
      {children}
    </ChannelContext>
  );
};

export default ChannelProvider;
