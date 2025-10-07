import { useDialogState } from "@metube/ui";
import { RoleContext, type RoleDialogType } from "./Context";
import { useState, type PropsWithChildren } from "react";
import type { IListRoleDto } from "@metube/dto";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchAllRoles } from "../services/fetchAllRoles";

export default function RoleProvider({ children }: PropsWithChildren) {
  const [open, setOpen] = useDialogState<RoleDialogType>(null);
  const [currentRow, setCurrentRow] = useState<IListRoleDto | null>(null);

  const query = useQuery({
    queryKey: ["listRoles"],
    queryFn: () => fetchAllRoles(),
    initialData: [],
    placeholderData: keepPreviousData,
  });

  return (
    <RoleContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        query,
      }}
    >
      {children}
    </RoleContext>
  );
}
