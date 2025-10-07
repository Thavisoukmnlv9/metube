import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@metube/ui";
import { formatDate } from "@metube/utils";

export const ListUserChannels = ({
  data,
}: {
  data: {
    subscribers: number;
    videos: number;
    id: string;
    name: string;
    image: string | null;
    status: "ACTIVE" | "SUSPENDED" | "BANNED" | null;
    createdAt: Date | null;
  }[];
}) => {
  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Channel</TableHead>
            <TableHead>Subscribers</TableHead>
            <TableHead>Videos</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((channel) => (
            <TableRow key={channel.id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={channel.image || ""} alt={channel.name} />
                    <AvatarFallback>{channel.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="font-medium">{channel.name}</div>
                </div>
              </TableCell>
              <TableCell>{channel.subscribers.toLocaleString()}</TableCell>
              <TableCell>{channel.videos}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    channel.status === "ACTIVE" ? "success" : "destructive"
                  }
                >
                  {channel.status}
                </Badge>
              </TableCell>
              <TableCell>
                {channel.createdAt ? formatDate(channel.createdAt) : ""}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
