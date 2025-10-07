import type { ICommentStatus, IListCommentDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import type { RowSelectionState } from "@tanstack/react-table";
import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Returns } from "tanstack-table-search-params";

export type CommentDialogType = "bulk" | "view" | "restrict" | "remove";

interface CommentContextType {
  open: CommentDialogType | null;
  setOpen: Dispatch<SetStateAction<CommentDialogType | null>>;
  selectIds: string[];
  setSelectIds: Dispatch<SetStateAction<string[]>>;
  stateAndOnChanges: Returns;
  rowSelection: RowSelectionState;
  setRowSelection: Dispatch<SetStateAction<RowSelectionState>>;
  resetCommentState: () => void;
  currentRow: IListCommentDto | null;
  setCurrentRow: Dispatch<SetStateAction<IListCommentDto | null>>;
  tabValue: ICommentStatus | "ALL";
  tableQuery: DefinedUseQueryResult<
    {
      data: IListCommentDto[];
      total: number;
    },
    Error
  >;
}

export const CommentContext = createContext<CommentContextType | null>(null);
