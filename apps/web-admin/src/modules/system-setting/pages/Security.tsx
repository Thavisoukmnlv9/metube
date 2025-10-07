import { useQuery } from "@tanstack/react-query";
import { systemSettingRoute } from "../routes";
import { trpcClient } from "@/libs/trpc-client";
import { securitySetting } from "../constants";
import type { ISecuritySettingsDto } from "@metube/dto";
import { Loading } from "@metube/ui";
import { SecurityForm } from "../components/SecurityForm";

const SecurityPage = () => {
  const search = systemSettingRoute.useSearch() as { tab?: string };

  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["security-setting"],
    queryFn: async () =>
      (await trpcClient.setting.getSettings.query(
        securitySetting
      )) as ISecuritySettingsDto,
    enabled: search.tab === "security",
  });

  return (
    <>
      {isLoading || (isFetching && <Loading className="h-96" />)}
      {error && <div className="text-red-500">Error: {error.message}</div>}
      {data && !isFetching && (
        <SecurityForm values={data} onSuccess={() => refetch()} />
      )}
    </>
  );
};
export default SecurityPage;
