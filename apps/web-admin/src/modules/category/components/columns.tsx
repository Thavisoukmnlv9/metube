import type { ColumnDef } from "@tanstack/react-table"
import { DataTableColumnHeader, Badge } from "@metube/ui"
import type { IListCategoriesDto } from "@metube/dto"
import { CategoryTableRowActions } from "./TableRowActions"

export const categoryColumns: ColumnDef<IListCategoriesDto>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Category" />,
    cell: ({ row }) => {
      const { name, emoji } = row.original
      return (
        <div className="flex items-center gap-1.5 max-w-40 truncate font-medium">
          {emoji && <span role="img" aria-label={`${name} category emoji`}>{emoji}</span>}
          <span>{name}</span>
        </div>
      )
    },
  },
  {
    accessorKey: "slug",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Slug" />,
    cell: ({ row }) => (
      <div className="max-w-40 truncate text-muted-foreground">
        <code className="text-xs bg-muted px-1 py-0.5 rounded">{row.original.slug}</code>
      </div>
    ),
  },
  {
    accessorKey: "parent",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Parent" />,
    cell: ({ row }) => {
      const { parent } = row.original
      return parent && typeof parent === "object" && parent !== null && "name" in parent ? (
        <div className="max-w-40 truncate">
          <span className="flex items-center gap-1">
            {"emoji" in parent && (parent as { emoji?: string }).emoji && (
              <span role="img" aria-hidden="true">{(parent as { emoji?: string }).emoji}</span>
            )}
            {(parent as { name: string }).name}
          </span>
        </div>
      ) : (
        <span className="text-sm text-muted-foreground italic">None</span>
      )
    },
  },
  {
    accessorKey: "videoCount",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Videos" />,
    cell: ({ row }) => {
      const count = row.original.videoCount
      return (
        <div className="font-medium tabular-nums text-center">
          {count > 0 ? count : <span className="text-muted-foreground">0</span>}
        </div>
      )
    },
    meta: { className: "w-20" },
  },
  {
    accessorKey: "isFeatured",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Featured" />,
    cell: ({ row }) => {
      const isFeatured = row.original.isFeatured
      return (
        <div className="">
          {isFeatured ? (
            <Badge
              variant="destructive"
              className="font-normal px-3 py-0.5 bg-pink-100 hover:bg-pink-100 text-pink-600 border-pink-200"
            >
              Featured
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="font-normal px-3 py-0.5 bg-white hover:bg-white text-gray-600 border-gray-200"
            >
              Not Featured
            </Badge>
          )}
        </div>
      )
    },
    meta: { className: "w-32" },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Created" />,
    cell: ({ row }) => {
      const date = row.original.createdAt
      return (
        <div className="justify-end"> {date} </div>
      )
    },
    meta: { className: "whitespace-nowrap" },
  },
  {
    id: "actions",
    header: "Actions",
    cell: CategoryTableRowActions,
  },
]