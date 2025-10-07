import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@metube/ui";
import RoleCardAction from "./CardAction";
import { KeyIcon, UsersIcon } from "lucide-react";
import { useCallback } from "react";
import { useRole } from "../contexts/useRole";
import type { IListRoleDto } from "@metube/dto";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";

const RoleCard = ({ role }: { role: IListRoleDto }) => {
  const { user } = useAuthStore();
  const { setCurrentRow, setOpen } = useRole();

  const handleViewDetails = useCallback(() => {
    setCurrentRow(role);
    setOpen("detail");
  }, [role, setCurrentRow, setOpen]);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{role.name}</CardTitle>
          <RoleCardAction role={role} />
        </div>
        <CardDescription>{role.description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex items-center gap-2 mb-2">
          <UsersIcon className="h-4 w-4 text-gray-500" />
          <span className="text-sm">{role.usedCount} staff members</span>
        </div>
        <div className="flex items-center gap-2">
          <KeyIcon className="h-4 w-4 text-gray-500" />
          <span className="text-sm">
            {role.permissions?.length ?? 0} permissions
          </span>
        </div>
      </CardContent>
      {hasPermission(user!.permissions, "roles.view", user?.role) && (
        <CardFooter className="pt-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={handleViewDetails}
          >
            View Permissions
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default RoleCard;
