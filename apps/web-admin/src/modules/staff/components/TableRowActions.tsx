import { useCallback, type PropsWithChildren } from "react";
import { useStaff } from "../contexts/useStaff";
import type { Row } from "@tanstack/react-table";
import type { IListStaffDto } from "@metube/dto";
import {
  Button,
  confirm,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@metube/ui";
import {
  CheckCircle2Icon,
  CheckCircleIcon,
  EditIcon,
  EyeIcon,
  EyeOffIcon,
  MoreHorizontalIcon,
  TrashIcon,
} from "lucide-react";
import type { StaffDialogType } from "../contexts/Context";
import { trpcClient } from "@/libs/trpc-client";
import { toast } from "sonner";
import { TRPCClientError } from "@trpc/client";
import { authClient } from "@/libs/auth-client";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";

export function StaffTableRowActions({
  row,
}: PropsWithChildren<{ row: Row<IListStaffDto> }>) {
  const { user } = useAuthStore();
  const {
    setOpen,
    setCurrentRow,
    tableQuery: { refetch },
  } = useStaff();

  const handleOpenDialog = (action: StaffDialogType) => {
    setCurrentRow(row.original);
    setOpen(action);
  };

  const handleDelete = useCallback(async () => {
    confirm({
      actionText: "Delete",
      cancelText: "Cancel",
      title: "Confirm Deletion",
      description:
        "Are you sure you want to delete this staff member? This action cannot be undone.",
    }).then(async () => {
      try {
        await trpcClient.staff.delete.mutate({ id: row.original.id });

        toast("Staff member deleted successfully.", {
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
  }, [row, refetch]);

  const handleChangeStatus = useCallback(async () => {
    const res = row.original.isActive
      ? await authClient.admin.banUser({ userId: row.original.id })
      : await authClient.admin.unbanUser({ userId: row.original.id });

    if (res.data) {
      refetch();

      toast("Staff member status updated successfully.", {
        icon: <CheckCircleIcon className="text-success size-4" />,
      });
    }

    if (res.error) {
      confirm({
        actionText: "Close",
        CancelProps: { className: "hidden" },
        title: "Error",
        description:
          res.error instanceof TRPCClientError
            ? res.error.message
            : "An unexpected error occurred while updating the status.",
      });
    }
  }, [row, refetch]);

  const renderActivateDeactivate = () => {
    const isActive = row.original.isActive;
    return (
      <DropdownMenuItem onClick={handleChangeStatus}>
        {isActive ? (
          <>
            Deactivate
            <DropdownMenuShortcut>
              <EyeOffIcon size={16} />
            </DropdownMenuShortcut>
          </>
        ) : (
          <>
            Activate
            <DropdownMenuShortcut>
              <CheckCircle2Icon size={16} />
            </DropdownMenuShortcut>
          </>
        )}
      </DropdownMenuItem>
    );
  };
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
        <DropdownMenuContent align="end" className="w-[160px]">
          {hasPermission(user!.permissions, "staff.view", user?.role) && (
            <DropdownMenuItem onClick={() => handleOpenDialog("detail")}>
              View Details
              <DropdownMenuShortcut>
                <EyeIcon size={16} />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {hasPermission(user!.permissions, "staff.edit", user?.role) && (
            <>
              <DropdownMenuItem onClick={() => handleOpenDialog("edit")}>
                Edit
                <DropdownMenuShortcut>
                  <EditIcon size={16} />
                </DropdownMenuShortcut>
              </DropdownMenuItem>
              {renderActivateDeactivate()}
              <DropdownMenuSeparator />
            </>
          )}
          {hasPermission(user!.permissions, "staff.delete", user?.role) && (
            <DropdownMenuItem onClick={handleDelete} className="text-red-500!">
              Delete
              <DropdownMenuShortcut>
                <TrashIcon size={16} />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
