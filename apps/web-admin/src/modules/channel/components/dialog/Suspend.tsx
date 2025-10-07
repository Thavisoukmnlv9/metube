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
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from "@metube/ui";
import { useChannel } from "../../contexts/useChannel";

export default function SuspendDialog({ open, currentRow }: ICurrentRowProps) {
  const { setOpen } = useChannel();
  return (
    <Dialog open={open} onOpenChange={() => setOpen(null)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Remove Channel Verification</DialogTitle>
          <DialogDescription>
            You are about to remove verification from {currentRow?.channelName}.
            This will remove their verification badge and associated privileges.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="remove-verification-reason">
              Reason for Removing Verification
            </Label>
            <Select defaultValue="policy-violation">
              <SelectTrigger>
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="policy-violation">
                  Policy Violation
                </SelectItem>
                <SelectItem value="impersonation">Impersonation</SelectItem>
                <SelectItem value="misleading">Misleading Content</SelectItem>
                <SelectItem value="inactive">Channel Inactivity</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="remove-verification-notes">Additional Notes</Label>
            <Textarea
              id="remove-verification-notes"
              placeholder="Enter any additional information..."
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="notify-remove-verification" defaultChecked />
            <Label htmlFor="notify-remove-verification">
              Notify channel owner
            </Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(null)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={() => setOpen(null)}>
            Remove Verification
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
