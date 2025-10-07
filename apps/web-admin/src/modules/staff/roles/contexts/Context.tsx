import type { IListRoleDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { createContext } from "react";

export type RoleDialogType = "add" | "edit" | "detail";

interface RoleContextType {
  open: RoleDialogType | null;
  setOpen: (str: RoleDialogType | null) => void;
  currentRow: IListRoleDto | null;
  setCurrentRow: React.Dispatch<React.SetStateAction<IListRoleDto | null>>;
  query: DefinedUseQueryResult<IListRoleDto[], Error>;
}

export const RoleContext = createContext<RoleContextType | null>(null);
