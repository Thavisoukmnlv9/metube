import Forbidden from "@/components/Forbidden";
import { Main } from "@/layouts/components/main";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@metube/ui";
import { hasPermission } from "@metube/utils";
import MaintenancePage from "./Maintenance";
import { systemSettingRoute } from "../routes";
import FeaturePage from "./Features";
import SecurityPage from "./Security";
import PerformancePage from "./Performance";
import SocialLoginPage from "./SocialLogin";

const SystemSettingPage = () => {
  const { user } = useAuthStore();
  const search = systemSettingRoute.useSearch() as { tab?: string };
  const nav = systemSettingRoute.useNavigate();

  if (!hasPermission(user!.permissions, "settings.view", user?.role))
    return <Forbidden />;

  return (
    <Main>
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">System Settings</h2>
          <p className="text-muted-foreground">
            Control core system functionality and feature availability
          </p>
        </div>
      </div>
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
        <Tabs
          value={search.tab || "maintenance"}
          onValueChange={(value) => nav({ search: { ...search, tab: value } })}
        >
          <TabsList className="w-full flex gap-2 flex-wrap h-auto">
            <TabsTrigger value="maintenance" className="flex-1">
              Maintenance
            </TabsTrigger>
            <TabsTrigger value="features" className="flex-1">
              Features
            </TabsTrigger>
            <TabsTrigger value="security" className="flex-1">
              Security
            </TabsTrigger>
            <TabsTrigger value="performance" className="flex-1">
              Performance
            </TabsTrigger>
            <TabsTrigger value="social-login" className="flex-1">
              Social Login
            </TabsTrigger>
          </TabsList>
          <TabsContent value="maintenance">
            <MaintenancePage />
          </TabsContent>
          <TabsContent value="features">
            <FeaturePage />
          </TabsContent>
          <TabsContent value="security">
            <SecurityPage />
          </TabsContent>
          <TabsContent value="performance">
            <PerformancePage />
          </TabsContent>
          <TabsContent value="social-login">
            <SocialLoginPage />
          </TabsContent>
        </Tabs>
      </div>
    </Main>
  );
};

export default SystemSettingPage;
