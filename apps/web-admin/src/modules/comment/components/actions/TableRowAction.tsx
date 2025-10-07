import type { IListCommentDto } from "@metube/dto";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@metube/ui";
import type { Row } from "@tanstack/react-table";
import {
  AlertTriangle,
  Ban,
  CheckCircle,
  Eye,
  MoreHorizontal,
  Trash2,
  XCircle,
} from "lucide-react";
import React, { type PropsWithChildren } from "react";
import { useCommand } from "../../contexts/useComment";
import { handleUpdate } from "../utils/Update";

export default function CommentTableRowAction({
  row,
}: PropsWithChildren<{ row: Row<IListCommentDto> }>) {
  const {
    setOpen,
    resetCommentState,
    setCurrentRow,
    tableQuery: { refetch },
  } = useCommand();
  const id = row.original.id;
  const resetCommentAndUpdateTable = () => {
    refetch();
    resetCommentState();
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>

        <DropdownMenuItem
          onClick={() => {
            setCurrentRow(row.original);
            setOpen("view");
          }}
        >
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() =>
            handleUpdate({
              id,
              resetCommentAndUpdateTable,
              update: { status: "APPROVED" },
            })
          }
        >
          <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
          Approve
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            handleUpdate({
              id,
              resetCommentAndUpdateTable,
              update: { status: "PENDING" },
            })
          }
        >
          <XCircle className="mr-2 h-4 w-4 text-yellow-500" />
          Mark as Pending
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            handleUpdate({
              id,
              resetCommentAndUpdateTable,
              update: { status: "FLAGGED" },
            })
          }
        >
          <AlertTriangle className="mr-2 h-4 w-4 text-orange-500" />
          Flag Comment
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={async () => {
            setCurrentRow(row.original);
            setOpen("remove");
          }}
        >
          <Trash2 className="mr-2 h-4 w-4 text-red-500" />
          Remove Comment
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => {}}>
          <Ban className="mr-2 h-4 w-4 text-red-500" />
          Restrict User
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
