import StaffTable from "../components/Table";
import { StaffPrimaryButtons } from "../components/PrimaryButtons";
import StaffProvider from "../contexts/Provider";
import { StaffDialogs } from "../components/Dialogs";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";
import Forbidden from "@/components/Forbidden";

const StaffPage = () => {
  const { user } = useAuthStore();

  if (!hasPermission(user!.permissions, "staff.view", user?.role))
    return <Forbidden />;

  return (
    <StaffProvider>
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Staff List</h2>
          <p className="text-muted-foreground">
            Manage your staff and their roles here.
          </p>
        </div>
        {hasPermission(user!.permissions, "staff.edit", user?.role) && (
          <StaffPrimaryButtons />
        )}
      </div>
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
        <StaffTable />
      </div>

      <StaffDialogs />
    </StaffProvider>
  );
};

export default StaffPage;
