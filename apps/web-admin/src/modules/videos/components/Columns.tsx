import type { ColumnDef } from "@tanstack/react-table"
import { Avatar, AvatarFallback, AvatarImage, Badge, DataTableColumnHeader } from "@metube/ui"
import type { IListVideosDto } from "@metube/dto"
import { VideoTableRowActions } from "./TableRowActions"

export const videoColumns: ColumnDef<IListVideosDto>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Title" />,
    cell: ({ row }) => {
      return (
        <div className="max-w-40 truncate font-medium">
          <div className="flex items-center gap-2">
            <div className="relative h-12 w-20 rounded overflow-hidden">
              <img
                src={row.original?.thumbnailUrl}
                alt={row.original?.title}
                className="object-cover h-full w-full"
              />
              <div className="absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-1 rounded">
                {row?.original?.durationInMinutes}: {row?.original?.durationInSeconds}
              </div>
            </div>
            <div className="max-w-[250px]">
              <div className="font-medium truncate">{row?.original?.title}</div>
            </div>
          </div>
        </div>
      )
    },
    enableHiding: false,
  },
  {
    accessorKey: "channel",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Channel" />,
    cell: ({ row }) => {
      const channelAvatar =  row?.original?.channel?.channelImage
      return (
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={channelAvatar} alt={"channelName"} />
            <AvatarFallback>{row.original?.channel?.channelImage?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-sm">{row.original?.channel?.channel}</div>
        </div>
      )
    },
    enableHiding: false,
  },
  {
    accessorKey: "videoStats.viewCount",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Views" />,
    cell: ({ row }) => {
      return (
        <>{row.original?.videoStats?.viewCount}</>
      )
    },
    enableHiding: false,
  },
  {
    accessorKey: "videoStats.commentCount",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Comments" />,
    cell: ({ row }) => {
      return (
        <>{row.original?.videoStats?.commentCount}</>
      )
    },
    enableHiding: false,
  },
  {
    accessorKey: "videoStats.commentCount",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Duration" />,
    cell: ({ row }) => {
      const rowRecord = row.original
      return (
        <>{`${rowRecord?.durationInMinutes}:${rowRecord?.durationInSeconds}`}</>
      )
    },
    enableHiding: false,
  },
  {
    accessorKey: "videoPublished.publishedAt",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Upload Date" />,
    cell: ({ row }) => {
      return (
        <>{`${row.original?.videoPublished?.publishedAt}`}</>
      )
    },
    enableHiding: false,
  },
  {
    accessorKey: "videoSettings.videoStatus",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const getStatus = getStatusBadge(row.original?.videoSettings?.videoStatus)
      return (
        <>{getStatus}</>
      )
    },
    enableHiding: false,
  },
   {
      id: "actions",
      header: "Actions",
      cell: VideoTableRowActions,
    },
]


const getStatusBadge = (status: string) => {
  switch (status) {
    case "PUBLISHED":
      return <Badge className="bg-green-500">Published</Badge>
    case "UNDER_REVIEW":
      return <Badge className="bg-yellow-500">Under Review</Badge>
    case "BANDED":
      return <Badge className="bg-red-500">Banned</Badge>
    case "scheduled":
      return <Badge className="bg-purple-500">Scheduled</Badge>
    case "DRAFT":
      return <Badge className="bg-gray-400">Draft</Badge>
    default:
      return <Badge className="bg-gray-500">Unknown</Badge>
  }
}
