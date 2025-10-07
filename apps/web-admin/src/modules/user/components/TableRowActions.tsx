import { useCallback, type PropsWithChildren } from "react";
import type { Row } from "@tanstack/react-table";
import type { IListUserDto } from "@metube/dto";
import {
  Button,
  confirm,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@metube/ui";
import {
  BanIcon,
  CheckCircleIcon,
  EditIcon,
  EyeIcon,
  MessageSquareIcon,
  MoreHorizontalIcon,
  PlaySquareIcon,
  ShieldAlertIcon,
  UserXIcon,
} from "lucide-react";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";
import { useUser } from "../Contexts/useUser";
import type { UserDialogType } from "../Contexts/Context";
import { trpcClient } from "@/libs/trpc-client";
import { toast } from "sonner";
import { TRPCClientError } from "@trpc/client";

export function UserTableRowActions({
  row,
}: PropsWithChildren<{ row: Row<IListUserDto> }>) {
  const { user } = useAuthStore();
  const {
    setOpen,
    setCurrentRow,
    tableQuery: { refetch },
  } = useUser();

  const handleOpenDialog = useCallback(
    (action: UserDialogType) => {
      setCurrentRow(row.original);
      setOpen(action);
    },
    [setCurrentRow, setOpen, row.original]
  );

  const handleBan = useCallback(() => {
    if (row.original.status !== "banned") handleOpenDialog("ban");
    else {
      confirm({
        actionText: "Confirm Unban",
        cancelText: "Cancel",
        title: "Unban User",
        description: `Are you sure you want to unban ${row.original.name}?`,
      }).then(async () => {
        try {
          await trpcClient.user.unban.mutate({ id: row.original.id });

          toast("User unbanned successfully.", {
            icon: <CheckCircleIcon className="text-success size-4" />,
          });

          refetch();
        } catch (error) {
          confirm({
            actionText: "Close",
            CancelProps: { className: "hidden" },
            title: "Error",
            description:
              error instanceof TRPCClientError
                ? error.message
                : "An unexpected error occurred.",
          });
        }
      });
    }
  }, [
    handleOpenDialog,
    refetch,
    row.original.id,
    row.original.name,
    row.original.status,
  ]);

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="data-[state=open]:bg-muted flex h-8 w-8 p-0"
          >
            <MoreHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-fit">
          {hasPermission(user!.permissions, "users.view", user?.role) && (
            <DropdownMenuItem onClick={() => handleOpenDialog("detail")}>
              View Details
              <DropdownMenuShortcut>
                <EyeIcon size={16} />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {hasPermission(user!.permissions, "users.edit", user?.role) && (
            <DropdownMenuItem onClick={() => handleOpenDialog("edit")}>
              Edit
              <DropdownMenuShortcut>
                <EditIcon size={16} />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          )}

          <DropdownMenuSeparator />
          {/* <DropdownMenuItem>
            <MailIcon className="mr-2 h-4 w-4" />
            Send Notice
          </DropdownMenuItem> */}

          {hasPermission(user!.permissions, "users.edit", user?.role) && (
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <BanIcon className="mr-2 h-4 w-4" />
                Restriction Options
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  onClick={() => handleOpenDialog("restrict-comment")}
                >
                  Restrict Comments
                  <DropdownMenuShortcut>
                    <MessageSquareIcon size={16} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOpenDialog("restrict-channel")}
                >
                  Restrict Channel Creation
                  <DropdownMenuShortcut>
                    <UserXIcon size={16} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleOpenDialog("restrict-content")}
                >
                  Restrict Content Upload
                  <DropdownMenuShortcut>
                    <PlaySquareIcon size={16} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleBan}
                  className={
                    row.original.status === "banned"
                      ? "text-green-600"
                      : "text-red-600"
                  }
                >
                  {row.original.status === "banned"
                    ? "Unban User"
                    : "Ban User Completely"}
                  <DropdownMenuShortcut>
                    <ShieldAlertIcon size={16} />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
