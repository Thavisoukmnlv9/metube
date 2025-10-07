import { Main } from "@/layouts/components/main";
import { Tabs, TabsList, TabsTrigger } from "@metube/ui";
import { Outlet, useLocation } from "@tanstack/react-router";
import { ShieldCheckIcon, UsersIcon } from "lucide-react";
import { useState } from "react";
import { staffManagementRoute } from "../routes";

const StaffManagementPage = () => {
  const { pathname } = useLocation();
  const nav = staffManagementRoute.useNavigate();

  const [value, setValue] = useState(
    pathname === "/app/staff" ? "staff" : "roles"
  );

  return (
    <Main>
      <Tabs defaultValue={value} onValueChange={setValue}>
        <TabsList className="mb-4">
          <TabsTrigger
            value="staff"
            className="flex items-center gap-2"
            onClick={() => nav({ to: "/app/staff" })}
          >
            <UsersIcon className="h-4 w-4" />
            Staff Members
          </TabsTrigger>
          <TabsTrigger
            value="roles"
            className="flex items-center gap-2"
            onClick={() => nav({ to: "/app/staff/roles" })}
          >
            <ShieldCheckIcon className="h-4 w-4" />
            Roles & Permissions
          </TabsTrigger>
        </TabsList>
        <Outlet />
      </Tabs>
    </Main>
  );
};

export default StaffManagementPage;
