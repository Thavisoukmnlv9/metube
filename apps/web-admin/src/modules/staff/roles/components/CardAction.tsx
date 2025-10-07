import type { IListRoleDto } from "@metube/dto";
import {
  Button,
  confirm,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@metube/ui";
import {
  CheckCircleIcon,
  EditIcon,
  EyeIcon,
  MoreVerticalIcon,
  Trash2Icon,
} from "lucide-react";
import { useCallback } from "react";
import { useRole } from "../contexts/useRole";
import { trpcClient } from "@/libs/trpc-client";
import { toast } from "sonner";
import { TRPCClientError } from "@trpc/client";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";

const RoleCardAction = ({ role }: { role: IListRoleDto }) => {
  const {
    setCurrentRow,
    setOpen,
    query: { refetch },
  } = useRole();
  const { user } = useAuthStore();

  const handleViewDetails = useCallback(() => {
    setCurrentRow(role);
    setOpen("detail");
  }, [role, setCurrentRow, setOpen]);

  const handleEditRole = useCallback(() => {
    setCurrentRow(role);
    setOpen("edit");
  }, [role, setCurrentRow, setOpen]);

  const handleDelete = useCallback(() => {
    confirm({
      actionText: "Delete",
      cancelText: "Cancel",
      title: "Confirm Deletion",
      description:
        "Are you sure you want to delete this role? This action cannot be undone.",
    }).then(async () => {
      try {
        await trpcClient.role.delete.mutate({ id: role.id });

        toast("Role deleted successfully.", {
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
  }, [refetch, role]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreVerticalIcon className="h-4 w-4" />
          <span className="sr-only">Actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {hasPermission(user!.permissions, "roles.view", user?.role) && (
          <DropdownMenuItem
            onClick={handleViewDetails}
            className="flex items-center gap-2"
          >
            <EyeIcon className="h-4 w-4" />
            View Details
          </DropdownMenuItem>
        )}
        {hasPermission(user!.permissions, "roles.edit", user?.role) && (
          <DropdownMenuItem
            onClick={handleEditRole}
            className="flex items-center gap-2"
          >
            <EditIcon className="h-4 w-4" />
            Edit
          </DropdownMenuItem>
        )}
        {hasPermission(user!.permissions, "roles.delete", user?.role) && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleDelete}
              className="text-red-600 dark:text-red-400 flex items-center gap-2"
            >
              <Trash2Icon className="h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default RoleCardAction;
