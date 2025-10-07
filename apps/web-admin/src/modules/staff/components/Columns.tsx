import type { IListStaffDto } from "@metube/dto";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  DataTableColumnHeader,
} from "@metube/ui";
import { formatDateTime } from "@metube/utils";
import type { ColumnDef } from "@tanstack/react-table";
import { StaffTableRowActions } from "./TableRowActions";
import { UserIcon } from "lucide-react";

export const staffColumns: ColumnDef<IListStaffDto>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Staff Member" />
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage
            src={row.original.image || "/placeholder.svg"}
            alt={row.original.name}
          />
          <AvatarFallback>
            <UserIcon className="text-primary size-5" />
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-medium">{row.original.name}</div>
          <div className="text-sm text-gray-500">{row.original.email}</div>
        </div>
      </div>
    ),
    enableHiding: false,
  },

  {
    accessorKey: "role",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Role" />
    ),
    cell: ({ row }) => (
      <Badge variant="outline" className="font-medium">
        {row.original.role}
      </Badge>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "isActive",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) =>
      row.original.isActive ? (
        <Badge variant="success">Active</Badge>
      ) : (
        <Badge variant="secondary">Inactive</Badge>
      ),
  },
  {
    accessorKey: "lastActiveAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last Active" />
    ),
    cell: ({ row }) =>
      row.original.lastActiveAt
        ? formatDateTime(row.original.lastActiveAt)
        : "N/A",
  },
  {
    id: "actions",
    cell: StaffTableRowActions,
  },
];
