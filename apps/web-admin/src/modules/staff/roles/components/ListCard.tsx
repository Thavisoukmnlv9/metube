import { Spinner, useIsMobile } from "@metube/ui";
import RoleCardSkeleton from "./CardSkeleton";
import { useRole } from "../contexts/useRole";
import { XIcon } from "lucide-react";
import RoleCard from "./Card";

const ListRoleCard = () => {
  const {
    query: { data, isLoading, isPending, isFetching, error },
  } = useRole();

  const isMobile = useIsMobile();

  return (
    <div className="space-y-4">
      {isLoading || isPending ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: isMobile ? 3 : 6 }).map((_, idx) => (
            <RoleCardSkeleton key={idx} />
          ))}
        </div>
      ) : error ? (
        <div className="flex h-48 items-center justify-center text-destructive">
          {(error as Error).message || "Something went wrong."}
        </div>
      ) : data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((val) => (
            <RoleCard role={val} key={val.id} />
          ))}
        </div>
      ) : (
        <div className="flex h-48 items-center justify-center gap-x-2">
          <XIcon className="size-4" /> No results.
        </div>
      )}

      {isFetching && !isLoading && (
        <div className="absolute right-2 top-2 text-xs text-muted-foreground animate-pulse">
          <Spinner /> Refreshing...
        </div>
      )}
    </div>
  );
};

export default ListRoleCard;
