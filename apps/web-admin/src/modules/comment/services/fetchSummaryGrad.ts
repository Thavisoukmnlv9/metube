import { trpcClient } from "@/libs/trpc-client";
import { useQuery } from "@tanstack/react-query";

export const useSummaryGradComment = () => {
  return useQuery({
    queryKey: ["commentSummaryGrad"],
    queryFn: () => trpcClient.comment.fetchSummaryGrad.query(),
    staleTime: 1000 * 60 * 5,
  });
};
