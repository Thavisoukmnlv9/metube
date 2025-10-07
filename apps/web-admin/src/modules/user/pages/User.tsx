import { Main } from "@/layouts/components/main";
import UserTable from "../components/Table";
import UserProvider from "../Contexts/Provider";
import { Tabs, TabsList, TabsTrigger } from "@metube/ui";
import { useUser } from "../Contexts/useUser";
import { userRoute } from "../routes";
import { useCallback } from "react";
import { UserPrimaryButtons } from "../components/PrimaryButtons";
import { UserDialogs } from "../components/Dialogs";

const UserPage = () => {
  return (
    <UserProvider>
      <Main>
        <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">User List</h2>
            <p className="text-muted-foreground">
              Manage your users and their roles here.
            </p>
          </div>
          <UserPrimaryButtons />
        </div>

        <Content />
      </Main>

      <UserDialogs />
    </UserProvider>
  );
};

const Content = () => {
  const nav = userRoute.useNavigate();
  const search = userRoute.useSearch();
  const { status } = useUser();

  const handleTabChange = useCallback(
    (value: "active" | "banned" | "all") => {
      nav({ search: { ...search, tab: value } });
    },
    [nav, search]
  );

  return (
    <Tabs value={status}>
      <TabsList className="grid w-full grid-cols-3 mb-2">
        <TabsTrigger value="all" onClick={() => handleTabChange("all")}>
          All Users
        </TabsTrigger>
        <TabsTrigger value="active" onClick={() => handleTabChange("active")}>
          Active
        </TabsTrigger>
        <TabsTrigger value="banned" onClick={() => handleTabChange("banned")}>
          Banned
        </TabsTrigger>
      </TabsList>
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
        <UserTable />
      </div>
    </Tabs>
  );
};

export default UserPage;
