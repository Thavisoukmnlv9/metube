import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { useStaff } from "../contexts/useStaff";
import { CreateStaffDialog } from "./actions/CreateDialog";
import { DetailStaffDialog } from "./actions/DetailDialog";
import { EditStaffDialog } from "./actions/EditDialog";
import { hasPermission } from "@metube/utils";

export function StaffDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useStaff();
  const { user } = useAuthStore();

  return (
    <>
      {hasPermission(user!.permissions, "staff.edit", user?.role) && (
        <CreateStaffDialog
          key="staff-add"
          open={open === "add"}
          onOpenChange={() => setOpen("add")}
        />
      )}

      {currentRow && (
        <>
          {hasPermission(user!.permissions, "staff.edit", user?.role) && (
            <EditStaffDialog
              key="staff-edit"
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

          <DetailStaffDialog
            key="staff-detail"
            open={open === "detail"}
            onOpenChange={() => {
              setOpen("detail");
              setTimeout(() => {
                setCurrentRow(null);
              }, 500);
            }}
            currentRow={currentRow}
          />
        </>
      )}
    </>
  );
}
