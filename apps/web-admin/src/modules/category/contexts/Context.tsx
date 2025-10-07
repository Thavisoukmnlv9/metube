import type { IListCategoriesComboboxDto, IListCategoriesDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { createContext } from "react";
import type { Returns } from "tanstack-table-search-params";

export type CategoryDialogType = "add" | "edit" | "detail" | "delete";

interface CategoryContextType {
  open: CategoryDialogType | null;
  setOpen: (str: CategoryDialogType | null) => void;
  currentRow: IListCategoriesDto | null;
  setCurrentRow: React.Dispatch<React.SetStateAction<IListCategoriesDto | null>>;
  stateAndOnChanges: Returns;
  tableQuery: DefinedUseQueryResult<
    {
      data: IListCategoriesDto[];
      total: number;
    },
    Error
  >;
  comboboxQuery: DefinedUseQueryResult<
    {
      data: IListCategoriesComboboxDto[];
      total: number;
    },
    Error
  >;
}

export const CategoryContext = createContext<CategoryContextType | null>(null);
