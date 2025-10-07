import type { IViewDetailCommentDto } from "@metube/dto";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Dialog,
  DialogFooter,
} from "@metube/ui";

import { getStatusBadge } from "../utils/StatusBadge";
import { Ban, CheckCircle, ExternalLink, Trash2 } from "lucide-react";
import { formatDateTime } from "@metube/utils";
import { handleUpdate } from "../utils/Update";

import { useCommand } from "../../contexts/useComment";
import { useQueryClient } from "@tanstack/react-query";
interface Props {
  readonly data: IViewDetailCommentDto;
}
export default function ViewDialogContent({ data }: Props) {
  const {
    setOpen,
    tableQuery: { refetch },
    resetCommentState,
  } = useCommand();

  const queryClient = useQueryClient();
  const handleResetCache = () => {
    queryClient.invalidateQueries({ queryKey: ["comment", data.id] });
  };
  const resetCommentAndUpdateTable = () => {
    refetch();
    resetCommentState();
    handleResetCache();
  };
  return (
    <Dialog>
      <div className="space-y-6">
        <div className="p-4 bg-muted rounded-lg">
          <p className="whitespace-pre-wrap">{data?.content}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                User Information
              </h3>
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Avatar className="h-10 w-10">
                  <AvatarImage
                    src={data?.userImage ?? "/placeholder.svg"}
                    alt={data?.userName}
                  />
                  <AvatarFallback>{data?.userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{data?.userName}</div>
                  <div className="text-sm text-muted-foreground text-wrap">
                    {data?.userEmail}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Comment Status
              </h3>
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span>Current Status:</span>
                  {getStatusBadge(data?.status)}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Engagement
              </h3>
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{data?.likeCount}</div>
                    <div className="text-xs text-muted-foreground">Likes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {data?.commentCount}
                    </div>
                    <div className="text-xs text-muted-foreground">Replies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-500">{0}</div>
                    <div className="text-xs text-muted-foreground">Flags</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Video Information
              </h3>
              <div className="p-3 bg-muted/50 rounded-lg ">
                <div className="space-y-3">
                  <div className="aspect-video rounded-md overflow-hidden bg-muted">
                    <img
                      src={data?.videoThumbnailUrl || "/placeholder.svg"}
                      alt={data?.videoTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="overflow-x-hidden">
                    <div className="font-medium ">{data?.videoTitle}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Avatar className="h-5 w-5">
                        <AvatarImage
                          src={data?.channelImage ?? "/placeholder.svg"}
                          alt={data?.channelName}
                        />
                        <AvatarFallback>
                          {data?.channelName?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-muted-foreground">
                        {data?.channelName}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full gap-1">
                    <ExternalLink className="h-3 w-3" />
                    View Video
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Timestamp Information
              </h3>
              <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Created:</span>
                  <span className="text-sm font-medium">
                    {formatDateTime(data?.createdAt)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Last Updated:</span>
                  <span className="text-sm font-medium">
                    {formatDateTime(data?.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DialogFooter className="flex flex-col sm:flex-data gap-2 sm:justify-between">
        <div className="flex gap-2">
          <Button
            variant="outline"
            //   onClick={() => handleRestrictUser(selectedComment)}
          >
            <Ban className="mr-2 h-4 w-4" />
            Restrict User
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              handleUpdate({
                id: data.id,
                resetCommentAndUpdateTable,
                update: { status: "BANNED" },
              })
            }
            className="text-red-500"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Remove Comment
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setOpen(null)}>
            Close
          </Button>
          <Button
            onClick={() => {
              handleUpdate({
                id: data.id,
                resetCommentAndUpdateTable,
                update: { status: "APPROVED" },
              });
            }}
          >
            <CheckCircle className="mr-2 h-4 w-4" />
            Approve Comment
          </Button>
        </div>
      </DialogFooter>
    </Dialog>
  );
}
