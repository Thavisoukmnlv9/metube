import type { IListUserDto } from "@metube/dto";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  DataTableColumnHeader,
} from "@metube/ui";
import { formatDate } from "@metube/utils";
import type { ColumnDef } from "@tanstack/react-table";
import { UserIcon } from "lucide-react";
import { UserTableRowActions } from "./TableRowActions";
import { ChannelsCell } from "./ChannelCell";

export const userColumns: ColumnDef<IListUserDto>[] = [
  {
    id: "name",
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="User" />
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarImage
            src={row.original.image || "/placeholder.svg"}
            alt={row.original.name}
          />
          <AvatarFallback>
            {" "}
            <UserIcon className="text-primary size-5" />
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-medium">{row.original.name}</div>
          <div className="text-xs text-gray-500">{row.original.email}</div>
        </div>
      </div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => (
      <Badge
        className="capitalize"
        variant={row.original.status === "active" ? "success" : "destructive"}
      >
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "channels",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Channels" />
    ),
    cell: ChannelsCell,
    enableHiding: true,
    enableSorting: false,
  },
  {
    accessorKey: "videos",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Videos" />
    ),
    cell: ({ row }) => row.original.videos,
    enableHiding: true,
    enableSorting: false,
  },
  {
    accessorKey: "subscribers",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Subscribers" />
    ),
    cell: ({ row }) => row.original.subscribers.toLocaleString(),
    enableHiding: true,
    enableSorting: false,
  },
  {
    accessorKey: "joined",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Joined" />
    ),
    cell: ({ row }) => formatDate(row.original.joined),
  },
  {
    accessorKey: "lastActive",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last Active" />
    ),
    cell: ({ row }) =>
      row.original.lastActive
        ? formatDate(row.original.lastActive)
        : "No activity",
  },
  {
    id: "actions",
    cell: UserTableRowActions,
  },
];
