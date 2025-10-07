import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader, Badge } from "@metube/ui";
import type { IListHashtagDto } from "@metube/dto";
import { toDMYForClient } from "@metube/utils";
import { HashtagTableRowActions } from "./TableRowActions";

export const categoryColumns: ColumnDef<IListHashtagDto>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => {
      const name = row.original.name ?? "—";
      return (
        <div className="flex items-center gap-1.5 max-w-40 truncate font-medium">
          <span>{name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const status = row.original.status ?? "UNKNOWN";
      return (
        <Badge
          variant={status === "ACTIVE" ? "success" : "destructive"}
          className="capitalize"
        >
          {(status || "").toLowerCase() || "unknown"}
        </Badge>
      );
    },
    filterFn: (row, id, value) => {
      const status = row.getValue(id);
      return status ? value.includes(status) : false;
    },
  },
  {
    accessorKey: "isFeatured",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Featured" />
    ),
    cell: ({ row }) => {
      const isFeatured = row.original.isFeatured ?? 0;
      return (
        <Badge variant={isFeatured ? "default" : "outline"}>
          {isFeatured ? "Yes" : "No"}
        </Badge>
      );
    },
    filterFn: (row, id, value) => {
      const featured = row.getValue(id);
      return featured !== undefined ? value.includes(featured) : false;
    },
  },
  {
    accessorKey: "lastUsed",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last Used" />
    ),
    cell: ({ row }) => {
      const lastUsed = row.original.lastUsed;
      if (!lastUsed) return <div>—</div>;
      const date = new Date(lastUsed);
      try {
        return <div>{toDMYForClient(date)}</div>;
      } catch {
        return <div>Invalid date</div>;
      }
    },
  },
  {
    accessorKey: "countTotal",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Total" />
    ),
    cell: ({ row }) => {
      const count = row.original.countTotal ?? 0;
      return <div className="">{count}</div>;
    },
  },
  {
    accessorKey: "count7Days",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last 7 Days" />
    ),
    cell: ({ row }) => {
      const count = row.original.count7Days ?? 0;
      return <div className="">{count}</div>;
    },
  },
  {
    accessorKey: "count30Days",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Last 30 Days" />
    ),
    cell: ({ row }) => {
      const count = row.original.count30Days ?? 0;
      return <div className="">{count}</div>;
    },
  },
  {
    accessorKey: "growthRate7Days",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="7-Day Growth" />
    ),
    cell: ({ row }) => {
      const growthRateStr = row.original.growthRate7Days ?? "0";
      const growthRate = parseFloat(growthRateStr) || 0;

      return (
        <div
          className={` ${growthRate > 0 ? "text-green-600" : growthRate < 0 ? "text-red-600" : ""}`}
        >
          {growthRate > 0 ? "+" : ""}
          {growthRate}%
        </div>
      );
    },
  },
  {
    accessorKey: "growthRate30Days",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="30-Day Growth" />
    ),
    cell: ({ row }) => {
      const growthRateStr = row.original.growthRate30Days ?? "0";
      const growthRate = parseFloat(growthRateStr) || 0;

      return (
        <div
          className={` ${growthRate > 0 ? "text-green-600" : growthRate < 0 ? "text-red-600" : ""}`}
        >
          {growthRate > 0 ? "+" : ""}
          {growthRate}%
        </div>
      );
    },
  },
  {
    accessorKey: "trending7Days",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="7-Day Trend" />
    ),
    cell: ({ row }) => {
      const trendingStr = row.original.trending7Days ?? "0";
      const trending = parseFloat(trendingStr) || 0;

      return (
        <div
          className={` ${trending > 0 ? "text-green-600" : trending < 0 ? "text-red-600" : ""}`}
        >
          {trending !== 0 ? (trending > 0 ? "↑" : "↓") : "–"}{" "}
          {Math.abs(trending).toFixed(2)}
        </div>
      );
    },
  },
  {
    accessorKey: "trending30Days",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="30-Day Trend" />
    ),
    cell: ({ row }) => {
      const trendingStr = row.original.trending30Days ?? "0";
      const trending = parseFloat(trendingStr) || 0;
      return (
        <div
          className={` ${trending > 0 ? "text-green-600" : trending < 0 ? "text-red-600" : ""}`}
        >
          {trending !== 0 ? (trending > 0 ? "↑" : "↓") : "–"}{" "}
          {Math.abs(trending).toFixed(2)}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: HashtagTableRowActions,
  },
];
