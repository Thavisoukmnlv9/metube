import { Button } from "@metube/ui";
import { ShieldIcon } from "lucide-react";
import { useRole } from "../contexts/useRole";

export function RolesPrimaryButtons() {
  const { setOpen } = useRole();

  return (
    <div className="flex gap-2">
      <Button
        onClick={() => setOpen("add")}
        className="flex items-center gap-2"
      >
        <ShieldIcon className="h-4 w-4" />
        Add New Role
      </Button>
    </div>
  );
}
