import React from "react";
import type { ICurrentRowProps } from "./type";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@metube/ui";
import { useChannel } from "../../contexts/useChannel";

export default function EditDialog({
  open,
  currentRow,
}: Readonly<ICurrentRowProps>) {
  const { setOpen } = useChannel();
  return (
    <Dialog open={open} onOpenChange={() => setOpen(null)}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Channel Details</DialogTitle>
          <DialogDescription>
            Update information for {currentRow?.contentTypeName}
          </DialogDescription>
        </DialogHeader>
        {currentRow && (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="channel-name">Channel Name</Label>
                <Input
                  id="channel-name"
                  defaultValue={currentRow.channelName}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="channel-type">Content Type</Label>
                {/* <Select defaultValue={currentRow.contentTypeName.toLowerCase()}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="gaming">Gaming</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                    <SelectItem value="fitness">Fitness</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                    <SelectItem value="music">Music</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="entertainment">Entertainment</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="diy">DIY</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select> */}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="channel-description">Description</Label>
              <Textarea
                id="channel-description"
                placeholder="Channel description..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="channel-status">Status</Label>
                <Select defaultValue={currentRow.status}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="banned">Banned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Strike Count</Label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8">
                    -
                  </Button>
                  <span className="w-8 text-center">{currentRow.strike}</span>
                  <Button variant="outline" size="icon" className="h-8 w-8">
                    +
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(null)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(null)}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
