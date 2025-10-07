import { useQuery } from "@tanstack/react-query";
import { systemSettingRoute } from "../routes";
import { trpcClient } from "@/libs/trpc-client";
import type { IPerformanceSettingsDto } from "@metube/dto";
import { performanceSetting } from "../constants";
import { Loading } from "@metube/ui";
import { PerformanceForm } from "../components/PerformanceForm";

const PerformancePage = () => {
  const search = systemSettingRoute.useSearch() as { tab?: string };

  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["performance-setting"],
    queryFn: async () =>
      (await trpcClient.setting.getSettings.query(
        performanceSetting
      )) as IPerformanceSettingsDto,
    enabled: search.tab === "performance",
  });

  return (
    <>
      {isLoading || (isFetching && <Loading className="h-96" />)}
      {error && <div className="text-red-500">Error: {error.message}</div>}
      {data && !isFetching && (
        <PerformanceForm values={data} onSuccess={() => refetch()} />
      )}
    </>
  );
};

export default PerformancePage;
