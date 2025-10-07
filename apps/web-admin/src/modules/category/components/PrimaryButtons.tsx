import { Button } from "@metube/ui";
import { UserPlusIcon } from "lucide-react";
import { useCategory } from "../contexts/useCategory";

export function CategoryPrimaryButtons() {
  const { setOpen } = useCategory();
  return (
    <div className="flex gap-2">
      <Button className="flex items-center gap-2 " onClick={() => setOpen("add")} >
        <UserPlusIcon className="h-4 w-4" /> Add Category
      </Button>
    </div>
  );
}
