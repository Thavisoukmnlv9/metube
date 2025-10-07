import { Button } from "@metube/ui";
import { Plus } from "lucide-react";
import { useHashtag } from "../contexts/useHashtag";

export function HashtagPrimaryButtons() {
  const { setOpen } = useHashtag();
  return (
    <div className="flex gap-2">
      <Button className="flex items-center gap-2 " onClick={() => setOpen("add")} >
        <Plus className="h-4 w-4" /> Add Hashtag
      </Button>
    </div>
  );
}
