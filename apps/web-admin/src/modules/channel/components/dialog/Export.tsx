import type { Props } from "./type";
import {
  Button,
  Checkbox,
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
} from "@metube/ui";
import { useChannel } from "../../contexts/useChannel";

export default function ExportDialog({ open }: Props) {
  const { setOpen, selectIds } = useChannel();
  return (
    <Dialog open={open} onOpenChange={() => setOpen(null)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Export Channels</DialogTitle>
          <DialogDescription>
            Choose the export format and options for your channel data.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="export-format">Export Format</Label>
            <Select defaultValue="csv">
              <SelectTrigger id="export-format">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Data to Export</Label>
            <div className="grid gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="export-all" defaultChecked />
                <Label htmlFor="export-all">All channel data</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="export-selected"
                  disabled={selectIds.length === 0}
                />
                <Label
                  htmlFor="export-selected"
                  className={
                    selectIds.length === 0 ? "text-muted-foreground" : ""
                  }
                >
                  Selected channels only ({selectIds.length})
                </Label>
              </div>
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Include Fields</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="include-basic" defaultChecked />
                <Label htmlFor="include-basic">Basic Info</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="include-stats" defaultChecked />
                <Label htmlFor="include-stats">Statistics</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="include-revenue" defaultChecked />
                <Label htmlFor="include-revenue">Revenue Data</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="include-history" defaultChecked />
                <Label htmlFor="include-history">History</Label>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(null)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(null)}>Export Data</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
