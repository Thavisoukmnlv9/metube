import type { IListChannelDto } from "@metube/dto";
import { Checkbox, cn, DataTableColumnHeader } from "@metube/ui";

import type { ColumnDef } from "@tanstack/react-table";

import ChannelActionMenu from "../actions/ChannelActionMenu";
import { formatDate } from "@metube/utils";

import { formatNumber } from "../../utils/formatNumber";
import { getStatusBadge } from "../../utils/StatusBagde";
import TooltipVerify from "./TooltipVerify";
import TooltipStrikes from "./TooltipStrikes";

export const ChannelColumns: ColumnDef<IListChannelDto>[] = [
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
    accessorKey: "channelName",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Channel" />
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <img
          src={row.original.channelImage ?? "/placeholder.svg"}
          alt={row.original.channelName}
          className="h-8 w-8 rounded-full object-cover"
        />
        <div>
          <div className="font-medium truncate">{row.original.channelName}</div>
          <div className="text-xs text-muted-foreground">
            {row.original.contentTypeName}
          </div>
        </div>
        {row.original.verify === "VERIFIED" && <TooltipVerify />}
        {row.original.strike > 0 && (
          <TooltipStrikes strike={row.original.strike} />
        )}
      </div>
    ),
    meta: { className: "w-48" },
    enableHiding: false,
  },
  {
    accessorKey: "owner",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Owner" />
    ),
    cell: ({ row }) => (
      <div className="w-fit text-nowrap">{row.original.owner}</div>
    ),
  },
  {
    accessorKey: "subscribers",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Subscribers" />
    ),
    cell: ({ row }) => (
      <div className="w-fit text-nowrap">
        {formatNumber(row.original.subscriberCount)}
      </div>
    ),
  },
  {
    accessorKey: "videoCount",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Videos" />
    ),
    cell: ({ row }) => (
      <div className="w-fit text-nowrap text-center">
        {formatNumber(row.original.videoCount)}
      </div>
    ),
  },

  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => (
      <div className="w-fit text-nowrap">
        {getStatusBadge(row.original.status)}
      </div>
    ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Created at" />
    ),
    cell: ({ row }) => (
      <div className="w-fit text-nowrap">
        {formatDate(row.original.createdAt)}
      </div>
    ),
  },
  {
    id: "actions",
    cell: ChannelActionMenu,
  },
];
