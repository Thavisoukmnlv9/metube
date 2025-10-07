import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { useRole } from "../contexts/useRole";
import { CreateRoleDialog } from "./actions/CreateDialog";
import DetailRoleDialog from "./actions/DetailDialog";
import { EditRoleDialog } from "./actions/EditDialog";
import { hasPermission } from "@metube/utils";

export function RoleDialogs() {
  const { user } = useAuthStore();
  const { open, setOpen, currentRow, setCurrentRow } = useRole();

  return (
    <>
      {hasPermission(user!.permissions, "roles.edit", user?.role) && (
        <CreateRoleDialog
          key="role-add"
          open={open === "add"}
          onOpenChange={() => setOpen("add")}
        />
      )}

      {currentRow && (
        <>
          {hasPermission(user!.permissions, "roles.edit", user?.role) && (
            <EditRoleDialog
              key="role-edit"
              open={open === "edit"}
              onOpenChange={() => {
                setOpen("edit");
                setTimeout(() => {
                  setCurrentRow(null);
                }, 500);
              }}
              currentRow={currentRow}
            />
          )}

          {hasPermission(user!.permissions, "roles.view", user?.role) && (
            <DetailRoleDialog
              key="role-detail"
              open={open === "detail"}
              onOpenChange={() => {
                setOpen("detail");
                setTimeout(() => {
                  setCurrentRow(null);
                }, 500);
              }}
              currentRow={currentRow}
            />
          )}
        </>
      )}
    </>
  );
}
