import { trpcClient } from "@/libs/trpc-client";
import { useQuery } from "@tanstack/react-query";

interface UseOneCommentOptions {
  id: string;
  enabled?: boolean;
}

export const useOneComment = ({ id, enabled = true }: UseOneCommentOptions) => {
  return useQuery({
    queryKey: ["comment", id],
    queryFn: () => trpcClient.comment.fetchAdminViewCommentById.query({ id }),
    enabled: !!id && enabled,
    staleTime: 1000 * 60 * 5,
  });
};
