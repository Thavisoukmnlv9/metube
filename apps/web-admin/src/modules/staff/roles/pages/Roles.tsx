import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { RoleDialogs } from "../components/Dialogs";
import ListRoleCard from "../components/ListCard";
import { RolesPrimaryButtons } from "../components/PrimaryButtons";
import RoleProvider from "../contexts/Provider";
import { hasPermission } from "@metube/utils";
import Forbidden from "@/components/Forbidden";

const StaffPage = () => {
  const { user } = useAuthStore();

  if (!hasPermission(user!.permissions, "roles.view", user?.role))
    return <Forbidden />;

  return (
    <RoleProvider>
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-semibold">Role Management</h2>
          <p className="text-gray-600">
            Oversee and assign roles to your staff members.
          </p>
        </div>
        {hasPermission(user!.permissions, "roles.edit", user?.role) && (
          <RolesPrimaryButtons />
        )}
      </div>
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
        <ListRoleCard />
      </div>

      <RoleDialogs />
    </RoleProvider>
  );
};

export default StaffPage;
