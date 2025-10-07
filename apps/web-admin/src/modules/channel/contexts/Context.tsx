import type { IListChannelDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import type { RowSelectionState } from "@tanstack/react-table";
import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Returns } from "tanstack-table-search-params";
export type IChannelDialogType =
  | "Add"
  | "Edit"
  | "View"
  | "Suspend"
  | "Filter"
  | "Export"
  | null;
interface IChannelContext {
  open: IChannelDialogType | null;
  setOpen: Dispatch<SetStateAction<IChannelDialogType | null>>;
  selectIds: string[];
  setSelectIds: Dispatch<SetStateAction<string[]>>;
  stateAndOnChanges: Returns;
  rowSelection: RowSelectionState;
  setRowSelection: Dispatch<SetStateAction<RowSelectionState>>;
  resetState: () => void;
  currentRow: IListChannelDto | null;
  setCurrentRow: Dispatch<SetStateAction<IListChannelDto | null>>;

  tableQuery: DefinedUseQueryResult<
    {
      data: IListChannelDto[];
      total: number;
    },
    Error
  >;
}

export const ChannelContext = createContext<IChannelContext | null>(null);
