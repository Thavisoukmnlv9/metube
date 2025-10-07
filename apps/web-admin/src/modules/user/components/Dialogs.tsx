import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { useUser } from "../Contexts/useUser";
import { hasPermission } from "@metube/utils";
import { CreateUserDialog } from "./actions/CreateDialog";
import { EditUserDialog } from "./actions/EditDialog";
import { DetailUserDialog } from "./actions/DetailDialog";
import { BanUserDialog } from "./actions/BanDialog";
import { UserChannelsDialog } from "./actions/ChannelsDialog";
import { RestrictUserDialog } from "./actions/RestrictDialog";

export function UserDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useUser();
  const { user } = useAuthStore();

  return (
    <>
      {hasPermission(user!.permissions, "users.edit", user?.role) && (
        <CreateUserDialog
          key="user-add"
          open={open === "add"}
          onOpenChange={() => setOpen("add")}
        />
      )}

      {currentRow && (
        <>
          {hasPermission(user!.permissions, "users.edit", user?.role) && (
            <>
              <EditUserDialog
                key="user-edit"
                open={open === "edit"}
                onOpenChange={() => {
                  setOpen("edit");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />

              <BanUserDialog
                key="user-ban"
                open={open === "ban"}
                onOpenChange={() => {
                  setOpen("ban");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />

              <RestrictUserDialog
                key="user-restrict-channel"
                open={open === "restrict-channel"}
                onOpenChange={() => {
                  setOpen("restrict-channel");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />

              <RestrictUserDialog
                key="user-restrict-comment"
                open={open === "restrict-comment"}
                onOpenChange={() => {
                  setOpen("restrict-comment");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />

              <RestrictUserDialog
                key="user-restrict-content"
                open={open === "restrict-content"}
                onOpenChange={() => {
                  setOpen("restrict-content");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />
            </>
          )}

          {hasPermission(user!.permissions, "users.view", user?.role) && (
            <>
              <DetailUserDialog
                key="user-detail"
                open={open === "detail"}
                onOpenChange={() => {
                  setOpen("detail");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />

              <UserChannelsDialog
                key="user-channel"
                open={open === "channel"}
                onOpenChange={() => {
                  setOpen("channel");
                  setTimeout(() => {
                    setCurrentRow(null);
                  }, 500);
                }}
                currentRow={currentRow}
              />
            </>
          )}
        </>
      )}
    </>
  );
}
