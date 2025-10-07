import { trpcClient } from "@/libs/trpc-client";
import type { IMaintenanceSettingsDto } from "@metube/dto";
import { useQuery } from "@tanstack/react-query";
import { MaintenanceForm } from "../components/MaintenanceForm";
import { Loading } from "@metube/ui";
import { maintenanceSetting } from "../constants";
import { systemSettingRoute } from "../routes";

const MaintenancePage = () => {
  const search = systemSettingRoute.useSearch() as { tab?: string };

  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["maintenance-setting"],
    queryFn: async () =>
      (await trpcClient.setting.getSettings.query(
        maintenanceSetting
      )) as IMaintenanceSettingsDto,
    enabled: search.tab === "maintenance" || search.tab === undefined,
  });

  return (
    <div className="space-y-4">
      {isLoading || (isFetching && <Loading className="h-96" />)}
      {error && <div className="text-red-500">Error: {error.message}</div>}
      {data && !isFetching && (
        <MaintenanceForm values={data} onSuccess={() => refetch()} />
      )}
    </div>
  );
};

export default MaintenancePage;
