import React, { useState } from "react";
import type { Props } from "./type";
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
  ScrollArea,
  Slider,
} from "@metube/ui";
import { useChannel } from "../../contexts/useChannel";
import { formatNumber } from "../../utils/formatNumber";

export default function FilterDialog({ open }: Props) {
  const { setOpen } = useChannel();
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [filterVerification, setFilterVerification] = useState("ALL");
  const [filterStrikeCount, setFilterStrikeCount] = useState([0, 3]);
  const [filterSubscriberRange, setFilterSubscriberRange] = useState([
    0, 1000000,
  ]);
  const [filterCreatedDateRange, setFilterCreatedDateRange] = useState<{
    from: string;
    to: string;
  }>({ from: "", to: "" });

  const resetFilters = () => {
    setFilterStatus("all");
    setFilterVerification("all");
    setFilterStrikeCount([0, 3]);
    setFilterSubscriberRange([0, 1000000]);
    setFilterCreatedDateRange({ from: "", to: "" });
  };
  return (
    <Dialog open={open} onOpenChange={() => setOpen(null)}>
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Filter Channels</DialogTitle>
          <DialogDescription>
            Set advanced filters to find specific channels.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="pr-4 flex-1 overflow-y-auto">
          <div className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label>Channel Status</Label>
              <div className="flex flex-wrap gap-2">
                {["ALL", "active", "suspended", "banned"].map((status) => (
                  <Button
                    key={status}
                    variant={filterStatus === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilterStatus(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Verification Status</Label>
              <div className="flex flex-wrap gap-2">
                {["ALL", "verified", "unverified"].map((status) => (
                  <Button
                    key={status}
                    variant={
                      filterVerification === status ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setFilterVerification(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label>Strike Count Range</Label>
                <span className="text-sm text-muted-foreground">
                  {filterStrikeCount[0]} - {filterStrikeCount[1]}
                </span>
              </div>
              <Slider
                defaultValue={filterStrikeCount}
                max={3}
                step={1}
                onValueChange={setFilterStrikeCount}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label>Subscriber Count</Label>
                <span className="text-sm text-muted-foreground">
                  {formatNumber(filterSubscriberRange[0])} -{" "}
                  {formatNumber(filterSubscriberRange[1])}
                </span>
              </div>
              <Slider
                defaultValue={filterSubscriberRange}
                max={10000000}
                step={1000}
                onValueChange={setFilterSubscriberRange}
              />
            </div>

            <div className="grid gap-2">
              <Label>Created Date Range</Label>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="date-from" className="text-xs">
                    From
                  </Label>
                  <Input
                    id="date-from"
                    type="date"
                    value={filterCreatedDateRange.from}
                    onChange={(e) =>
                      setFilterCreatedDateRange({
                        ...filterCreatedDateRange,
                        from: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="date-to" className="text-xs">
                    To
                  </Label>
                  <Input
                    id="date-to"
                    type="date"
                    value={filterCreatedDateRange.to}
                    onChange={(e) =>
                      setFilterCreatedDateRange({
                        ...filterCreatedDateRange,
                        to: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="flex items-center justify-between pt-4">
          <Button variant="outline" onClick={resetFilters}>
            Reset Filters
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setOpen(null)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(null)}>Apply Filters</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
