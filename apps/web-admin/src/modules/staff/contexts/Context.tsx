import type { IListRoleDto, IListStaffDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { createContext } from "react";
import type { Returns } from "tanstack-table-search-params";

export type StaffDialogType = "add" | "edit" | "detail";

interface StaffContextType {
  open: StaffDialogType | null;
  setOpen: (str: StaffDialogType | null) => void;
  currentRow: IListStaffDto | null;
  setCurrentRow: React.Dispatch<React.SetStateAction<IListStaffDto | null>>;
  stateAndOnChanges: Returns;
  tableQuery: DefinedUseQueryResult<
    {
      data: IListStaffDto[];
      total: number;
    },
    Error
  >;
  roleQuery: DefinedUseQueryResult<IListRoleDto[], Error>;
}

export const StaffContext = createContext<StaffContextType | null>(null);
