import type { IListCommentDto } from "@metube/dto";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Checkbox,
  cn,
  DataTableColumnHeader,
} from "@metube/ui";
import { formatDateTime } from "@metube/utils";

import type { ColumnDef } from "@tanstack/react-table";
import CommentTableRowAction from "./actions/TableRowAction";
import { getStatusBadge } from "./utils/StatusBadge";

export const CommentColumns: ColumnDef<IListCommentDto>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    meta: {
      className: cn(
        "sticky md:table-cell left-0 z-10 rounded-tl",
        "bg-background transition-colors duration-200 group-hover/row:bg-muted group-data-[state=selected]/row:bg-muted"
      ),
    },
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  {
    accessorKey: "content",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Comment" />
    ),
    cell: ({ row }) => <div className="truncate">{row.original.content}</div>,
    meta: { className: "max-w-50 min-w-36" },
    enableHiding: false,
  },
  {
    accessorKey: "user",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="User" />
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarImage
            src={row.original.image ?? "/placeholder.svg"}
            alt={row.original.name}
          />
          <AvatarFallback>{row.original.name}</AvatarFallback>
        </Avatar>
        <span className="font-semibold max-w-36 truncate">
          {row.original.name}
        </span>
      </div>
    ),
    meta: { className: "w-36" },
  },
  {
    accessorKey: "video",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Video" />
    ),
    cell: ({ row }) => {
      const { thumbnailUrl, title } = row.original;

      return (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded overflow-hidden">
            <img
              src={thumbnailUrl ?? "/placeholder.svg"}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="truncate w-36">{title}</div>
        </div>
      );
    },
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      return getStatusBadge(row.original.status);
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created at" />
    ),
    cell: ({ row }) => (
      <div className="w-fit text-nowrap">
        {formatDateTime(row.original.createdAt)}
      </div>
    ),
  },
  {
    accessorKey: "engagement",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Engagement" />
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2 cursor-pointer hover:bg-muted p-1 rounded transition-colors">
        <span className="text-sm text-black">👍 {row.original.likeCount}</span>
        <span className="text-sm">💬 {row.original.commentCount}</span>
        {row.original.flags > 0 && (
          <span className="text-sm text-black">🚩 {row.original.flags}</span>
        )}
      </div>
    ),
  },
  {
    id: "actions",
    cell: CommentTableRowAction,
  },
];
