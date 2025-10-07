import type { IListUserDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { createContext } from "react";
import type { Returns } from "tanstack-table-search-params";

export type UserDialogType =
  | "add"
  | "edit"
  | "detail"
  | "ban"
  | "channel"
  | "restrict-comment"
  | "restrict-channel"
  | "restrict-content";

interface UserContextType {
  open: UserDialogType | null;
  setOpen: (str: UserDialogType | null) => void;
  currentRow: IListUserDto | null;
  setCurrentRow: React.Dispatch<React.SetStateAction<IListUserDto | null>>;
  stateAndOnChanges: Returns;
  status: "active" | "banned" | "all";
  tableQuery: DefinedUseQueryResult<
    {
      data: IListUserDto[];
      total: number;
    },
    Error
  >;
}

export const UserContext = createContext<UserContextType | null>(null);
