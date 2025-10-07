import type { IListHashtagDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { createContext } from "react";
import type { Returns } from "tanstack-table-search-params";

export type HashtagDialogType = "add" | "edit" | "detail" | "delete";

interface CategoryContextType {
  open: HashtagDialogType | null;
  setOpen: (str: HashtagDialogType | null) => void;
  currentRow: IListHashtagDto | null;
  setCurrentRow: React.Dispatch<React.SetStateAction<IListHashtagDto | null>>;
  stateAndOnChanges: Returns;
  tableQuery: DefinedUseQueryResult<
    {
      data: IListHashtagDto[];
      total: number;
    },
    Error
  >
}

export const HashtagContext = createContext<CategoryContextType | null>(null);
