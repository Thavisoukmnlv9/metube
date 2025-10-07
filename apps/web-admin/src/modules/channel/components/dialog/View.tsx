import React from "react";
import type { ICurrentRowProps } from "./type";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  ScrollArea,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@metube/ui";
import { useChannel } from "../../contexts/useChannel";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Check } from "lucide-react";
import { formatNumber } from "../../utils/formatNumber";
import { getStatusBadge } from "../../utils/StatusBagde";
import { formatDate } from "@metube/utils";

export default function ViewDialog({ open, currentRow }: ICurrentRowProps) {
  const { setOpen } = useChannel();
  return (
    <Dialog open={open} onOpenChange={() => setOpen(null)}>
      <DialogContent className="max-w-3xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle>Channel Details</DialogTitle>
          <DialogDescription>
            Comprehensive information about this channel
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          {currentRow && (
            <div className="space-y-6">
              {/* Channel Header */}
              <div className="flex items-center gap-4">
                <img
                  src={currentRow.channelImage ?? "/placeholder.svg"}
                  alt={currentRow.channelImage}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold">
                      {currentRow.channelName}
                    </h2>
                    {currentRow.verify === "VERIFIED" && (
                      <Check className="h-5 w-5 text-blue-500" />
                    )}
                  </div>
                  <p className="text-muted-foreground">
                    {currentRow.contentTypeName}
                  </p>
                </div>
              </div>

              {/* Channel Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg border p-4 text-center">
                  <p className="text-sm text-muted-foreground">Subscribers</p>
                  <p className="text-2xl font-bold">
                    {formatNumber(currentRow.subscriberCount)}
                  </p>
                </div>
                <div className="rounded-lg border p-4 text-center">
                  <p className="text-sm text-muted-foreground">Videos</p>
                  <p className="text-2xl font-bold">{currentRow.videoCount}</p>
                </div>
                <div className="rounded-lg border p-4 text-center">
                  <p className="text-sm text-muted-foreground">Total View</p>
                  <p className="text-2xl font-bold">
                    ${formatNumber(currentRow.videoCount * 1000)}
                  </p>
                </div>
              </div>

              {/* Channel Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Channel Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Owner</p>
                    <p>{currentRow.owner}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Owner ID</p>
                    <p>{currentRow.ownerId}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Status</p>
                    {getStatusBadge(currentRow.status)}
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p>{formatDate(currentRow.createdAt)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Last Active</p>
                    <p>{formatDate(currentRow.createdAt)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      Strike Count
                    </p>
                    <p>{currentRow.strike}</p>
                  </div>
                </div>
              </div>

              {/* Channel Analytics Preview */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Analytics Preview</h3>
                <div className="h-[200px] rounded-lg border bg-muted/20 flex items-center justify-center">
                  <p className="text-muted-foreground">
                    Channel analytics visualization would appear here
                  </p>
                </div>
              </div>

              {/* Recent Videos */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Recent Videos</h3>
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Views</TableHead>
                        <TableHead>Uploaded</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Sample Video 1</TableCell>
                        <TableCell>12.5K</TableCell>
                        <TableCell>3 days ago</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Sample Video 2</TableCell>
                        <TableCell>8.2K</TableCell>
                        <TableCell>1 week ago</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Sample Video 3</TableCell>
                        <TableCell>24.7K</TableCell>
                        <TableCell>2 weeks ago</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(null)}>
            Close
          </Button>
          <Button
            onClick={() => {
              setOpen("Edit");
            }}
          >
            Edit Channel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
