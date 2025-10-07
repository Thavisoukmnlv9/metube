import { trpcClient } from "@/libs/trpc-client";
import { useQuery } from "@tanstack/react-query";
import { featureSetting } from "../constants";
import type { IFeatureSettingsDto } from "@metube/dto";
import { systemSettingRoute } from "../routes";
import { Loading } from "@metube/ui";
import { FeatureForm } from "../components/FeatureForm";

const FeaturePage = () => {
  const search = systemSettingRoute.useSearch() as { tab?: string };

  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["feature-setting"],
    queryFn: async () =>
      (await trpcClient.setting.getSettings.query(
        featureSetting
      )) as IFeatureSettingsDto,
    enabled: search.tab === "features",
  });

  return (
    <>
      {isLoading || (isFetching && <Loading className="h-96" />)}
      {error && <div className="text-red-500">Error: {error.message}</div>}
      {data && !isFetching && (
        <FeatureForm values={data} onSuccess={() => refetch()} />
      )}
    </>
  );
};

export default FeaturePage;
