import { useQuery } from "@tanstack/react-query";
import { systemSettingRoute } from "../routes";
import { trpcClient } from "@/libs/trpc-client";
import { socialLoginSetting } from "../constants";
import type { ISocialLoginSettingsDto } from "@metube/dto";
import { SocialLoginForm } from "../components/SocialLoginForm";
import { Loading } from "@metube/ui";

const SocialLoginPage = () => {
  const search = systemSettingRoute.useSearch() as { tab?: string };

  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["social-login-setting"],
    queryFn: async () =>
      (await trpcClient.setting.getSettings.query(
        socialLoginSetting
      )) as ISocialLoginSettingsDto,
    enabled: search.tab === "social-login",
  });

  return (
    <>
      {isLoading || (isFetching && <Loading className="h-96" />)}
      {error && <div className="text-red-500">Error: {error.message}</div>}
      {data && !isFetching && (
        <SocialLoginForm values={data} onSuccess={() => refetch()} />
      )}
    </>
  );
};

export default SocialLoginPage;
