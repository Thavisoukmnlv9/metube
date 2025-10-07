import { Button } from "@metube/ui";
import { UserPlusIcon } from "lucide-react";
import { useStaff } from "../contexts/useStaff";

export function StaffPrimaryButtons() {
  const { setOpen } = useStaff();

  return (
    <div className="flex gap-2">
      <Button
        className="flex items-center gap-2"
        onClick={() => setOpen("add")}
      >
        <UserPlusIcon className="h-4 w-4" />
        Add Staff Member
      </Button>
    </div>
  );
}
