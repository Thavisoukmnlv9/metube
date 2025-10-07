import type { IGetDetailUserResponse, IListUserDto } from "@metube/dto";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  DialogFooter,
} from "@metube/ui";
import { formatDate } from "@metube/utils";
import { EditIcon, MailIcon, UserIcon } from "lucide-react";
import { useUser } from "../../Contexts/useUser";

interface Props {
  onOpenChange: (open: boolean) => void;
  data: IGetDetailUserResponse;
  row: IListUserDto;
}

export const UserDetail = ({ onOpenChange, data, row }: Props) => {
  const { setOpen, setCurrentRow } = useUser();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 flex flex-col items-center">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={data.image || ""} alt={data.name} />
            <AvatarFallback>
              <UserIcon className="text-primary size-8" />
            </AvatarFallback>
          </Avatar>
          <h3 className="text-lg font-semibold">{data.name}</h3>
          <p className="text-sm text-gray-500">{data.email}</p>
          <div className="mt-2">
            <Badge
              variant={data.status === "active" ? "success" : "destructive"}
              className="capitalize"
            >
              {data.status}
            </Badge>
          </div>
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-500">Joined</h4>
              <p>{formatDate(data.joined)}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Last Active</h4>
              <p>
                {data.lastActive ? formatDate(data.lastActive) : "No Activity"}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Channels</h4>
              <p>{data.channelCount}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Videos</h4>
              <p>{data.videos}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Subscribers</h4>
              <p>{data.subscribers.toLocaleString()}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">User ID</h4>
              <p>{data.id}</p>
            </div>
          </div>

          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium mb-2">Channels</h4>
            <div className="space-y-2">
              {data.channels.map((channel) => (
                <div
                  key={channel.id}
                  className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-md"
                >
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={channel.image || ""}
                        alt={channel.name}
                      />
                      <AvatarFallback>{channel.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{channel.name}</div>
                      <div className="text-xs text-gray-500">
                        {channel.subscribers.toLocaleString()} subscribers
                      </div>
                    </div>
                  </div>
                  <Badge variant={channel.status ? "success" : "destructive"}>
                    {channel.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <DialogFooter className="flex justify-between">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setCurrentRow(row);
              setOpen("edit");
            }}
          >
            <EditIcon className="mr-2 h-4 w-4" />
            Edit User
          </Button>
          <Button variant="outline">
            <MailIcon className="mr-2 h-4 w-4" />
            Send Notice
          </Button>
        </div>
        <Button variant="default" onClick={() => onOpenChange(false)}>
          Close
        </Button>
      </DialogFooter>
    </>
  );
};
