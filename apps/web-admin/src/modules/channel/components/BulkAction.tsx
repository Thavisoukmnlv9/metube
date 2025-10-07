import { Button } from "@metube/ui";
import { Check, Lock, Trash } from "lucide-react";
import React from "react";

type Props = {
  selectIds: string[];
};
export default function BulkAction({ selectIds }: Props) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={selectIds.length === 0}
          onClick={() => {}}
        >
          <Trash className="mr-2 h-4 w-4" />
          Delete
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={selectIds.length === 0}
          onClick={() => {}}
        >
          <Lock className="mr-2 h-4 w-4" />
          Ban
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={selectIds.length === 0}
          onClick={() => {}}
        >
          <Check className="mr-2 h-4 w-4" />
          Verify
        </Button>
      </div>
    </div>
  );
}
