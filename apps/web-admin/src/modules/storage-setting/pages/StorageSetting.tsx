import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";
import Forbidden from "@/components/Forbidden";
import { useQuery } from "@tanstack/react-query";
import { trpcClient } from "@/libs/trpc-client";
import type { IStorageSettingsDto } from "@metube/dto";
import { storageSetting } from "../constants";
import { StorageForm } from "../components/StorageSettingForm";
import { Loading } from "@metube/ui";
import { Main } from "@/layouts/components/main";

const StorageSettingPage = () => {
  const { user } = useAuthStore();
  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["storage-setting"],
    queryFn: async () =>
      (await trpcClient.setting.getSettings.query(
        storageSetting
      )) as IStorageSettingsDto,
  });

  if (!hasPermission(user!.permissions, "settings.view", user?.role))
    return <Forbidden />;

  return (
    <Main>
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Storage Settings
          </h2>
          <p className="text-muted-foreground">
            Configure file storage options and CDN settings
          </p>
        </div>
      </div>
      {isLoading || (isFetching && <Loading className="h-96" />)}
      {error && <div className="text-red-500">Error: {error.message}</div>}
      {data && !isFetching && (
        <StorageForm values={data} onSuccess={() => refetch()} />
      )}
    </Main>
  );
};

export default StorageSettingPage;
