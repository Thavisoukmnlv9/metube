import { Button, DialogFooter, Skeleton } from "@metube/ui";
import { Ban, CheckCircle, ExternalLink, Trash2 } from "lucide-react";

export function ViewDialogSkeleton() {
  return (
    <div className="space-y-6">
      <div className="p-4 bg-muted rounded-lg">
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-[90%] mb-2" />
        <Skeleton className="h-4 w-[80%]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              User Information
            </h3>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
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
                <Skeleton className="h-5 w-20 rounded-full" />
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
                  <Skeleton className="h-8 w-12 mx-auto mb-1" />
                  <div className="text-xs text-muted-foreground">Likes</div>
                </div>
                <div className="text-center">
                  <Skeleton className="h-8 w-12 mx-auto mb-1" />
                  <div className="text-xs text-muted-foreground">Replies</div>
                </div>
                <div className="text-center">
                  <Skeleton className="h-8 w-12 mx-auto mb-1" />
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
                <Skeleton className="aspect-video rounded-md w-full" />
                <div>
                  <Skeleton className="h-4 w-full mb-2" />
                  <div className="flex items-center gap-2 mt-1">
                    <Skeleton className="h-5 w-5 rounded-full" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-1"
                  disabled
                >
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
                <Skeleton className="h-4 w-32" />
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Last Updated:</span>
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:justify-between">
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            <Ban className="mr-2 h-4 w-4" />
            Restrict User
          </Button>
          <Button variant="outline" disabled className="text-red-500">
            <Trash2 className="mr-2 h-4 w-4" />
            Remove Comment
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            Close
          </Button>
          <Button disabled>
            <CheckCircle className="mr-2 h-4 w-4" />
            Approve Comment
          </Button>
        </div>
      </DialogFooter>
    </div>
  );
}
