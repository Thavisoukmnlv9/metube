import type { IListChannelDto } from "@metube/dto";
import {
  Button,
  confirm,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@metube/ui";
import type { Row } from "@tanstack/react-table";
import {
  // DollarSign,
  Edit,
  Eye,
  Lock,
  MoreHorizontal,
  Shield,
  Trash,
  Unlock,
} from "lucide-react";
import React, { type PropsWithChildren } from "react";
import { useChannel } from "../../contexts/useChannel";
import { trpcClient } from "@/libs/trpc-client";

export default function ChannelActionMenu({
  row,
}: PropsWithChildren<{ row: Row<IListChannelDto> }>) {
  const condition = true;
  const {
    setOpen,
    setCurrentRow,
    resetState,
    tableQuery: { refetch },
  } = useChannel();

  const handleDelete = async (id: string) => {
    try {
      const next = await confirm({
        title: "Delete Channel",
        description: "Are you sure you want to delete this channel?",
        actionText: "Delete",
        cancelText: "Cancel",
      });
      if (next) {
        await trpcClient.channel.delete.mutate({
          id,
        });
        refetch();
        resetState();
      }
    } catch (error) {
      let errorMessage =
        "An error occurred while creating the staff member. Please try again.";
      if (error instanceof Error) errorMessage = error.message;

      confirm({
        actionText: "Retry",
        title: "Failed to Create Staff Member",
        description: errorMessage,
        CancelProps: { className: "hidden" },
      });
    }
  };
  if (!row) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => {
            setCurrentRow(row.original);
            setOpen("Edit");
          }}
        >
          <Edit className="mr-2 h-4 w-4" />
          Edit Details
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            setCurrentRow(row.original);
            setOpen("View");
          }}
        >
          <Eye className="mr-2 h-4 w-4" />
          View Channel
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {condition ? (
          <DropdownMenuItem onClick={() => {}}>
            <Lock className="mr-2 h-4 w-4" />
            Suspend Channel
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem>
            <Unlock className="mr-2 h-4 w-4" />
            Reactivate Channel
          </DropdownMenuItem>
        )}
        {condition ? (
          <DropdownMenuItem onClick={() => {}}>
            <Shield className="mr-2 h-4 w-4" />
            Verify Channel
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem>
            <Shield className="mr-2 h-4 w-4" />
            Remove Verification
          </DropdownMenuItem>
        )}
        {/* <DropdownMenuItem>
          <DollarSign className="mr-2 h-4 w-4" />
          {condition ? "Disable Monetization" : "Enable Monetization"}
        </DropdownMenuItem> */}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-red-600"
          onClick={() => handleDelete(row.original.id)}
        >
          <Trash className="mr-2 h-4 w-4" />
          Delete Channel
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
