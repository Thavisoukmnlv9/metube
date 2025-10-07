import { useState, type PropsWithChildren } from "react";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useTableSearchParams } from "tanstack-table-search-params";

import { CommentContext, type CommentDialogType } from "./Context";
import { commentRoute } from "../routes";
import { fetchAllComment } from "../services/fetchAllComment";
import type { IListCommentDto } from "@metube/dto";

const CommentProvider = ({ children }: PropsWithChildren) => {
  const navigate = commentRoute.useNavigate();
  const query = commentRoute.useSearch();
  const searchParams = commentRoute.useSearch() as {
    tab?: "ALL" | "APPROVED" | "PENDING" | "FLAGGED" | "SPAM";
  };

  // 🧠 State
  const [open, setOpen] = useState<CommentDialogType | null>(null);
  const [currentRow, setCurrentRow] = useState<IListCommentDto | null>(null);
  const [rowSelection, setRowSelection] = useState<Record<number, boolean>>({});
  const [selectIds, setSelectIds] = useState<string[]>([]);

  const queryClient = useQueryClient();
  const handleResetCache = () => {
    queryClient.invalidateQueries({ queryKey: ["commentSummaryGrad"] });
  };
  // 🔄 Reset all state
  const resetCommentState = () => {
    setOpen(null);
    setCurrentRow(null);
    setRowSelection({});
    setSelectIds([]);
    handleResetCache();
  };

  // 🔍 Table search params handler
  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: commentRoute.path,
  });

  // 📦 Table data query
  const tableQuery = useQuery({
    queryKey: [
      "listComment",
      stateAndOnChanges.state.columnFilters,
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
      searchParams.tab,
    ],
    queryFn: () =>
      fetchAllComment({
        columnFilters: stateAndOnChanges.state.columnFilters,
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
        status: searchParams.tab === "ALL" ? undefined : searchParams.tab,
      }),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });

  // 🧩 Provide context to children
  return (
    <CommentContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        rowSelection,
        setRowSelection,
        selectIds,
        setSelectIds,
        tabValue: searchParams.tab || "ALL",
        tableQuery,
        stateAndOnChanges,
        resetCommentState,
      }}
    >
      {children}
    </CommentContext>
  );
};

export default CommentProvider;
