import { Button } from "@metube/ui";
import { UserPlusIcon } from "lucide-react";
import { useUser } from "../Contexts/useUser";

export function UserPrimaryButtons() {
  const { setOpen } = useUser();

  return (
    <div className="flex gap-2">
      <Button
        className="flex items-center gap-2"
        onClick={() => setOpen("add")}
      >
        <UserPlusIcon className="h-4 w-4" />
        Add User
      </Button>
    </div>
  );
}
