import { Button } from "@metube/ui";
import { UserPlusIcon } from "lucide-react";
import { useVideo } from "../contexts/useVideo";

export function VideoPrimaryButtons() {
  const { setOpen } = useVideo();
  return (
    <div className="flex gap-2">
      <Button className="flex items-center gap-2 " onClick={() => setOpen("add")} >
        <UserPlusIcon className="h-4 w-4" /> Add Video
      </Button>
    </div>
  );
}
