import { trpcClient } from "@/libs/trpc-client";

export const fetchChannelComboboxItems = async ({
  pageParam,
  search,
  limit = 2,
}: {
  pageParam: number
  search?: string
  limit?: number
}) => {
  const result = await trpcClient.user.getChannelCombobox.query({
    offset: pageParam * limit,
    limit,
    search,
  });

  return {
    items: result,
    nextOffset: result.length === limit ? pageParam + 1 : undefined,
  };
};

export const fetchCategoryComboboxItems = async ({
  pageParam,
  search,
  limit = 2,
}: {
  pageParam: number
  search?: string
  limit?: number
}) => {
  const result = await trpcClient.category.combobox.query({
    offset: pageParam * limit,
    limit,
    search,
  });

  return {
    items: result,
    nextOffset: result.length === limit ? pageParam + 1 : undefined,
  };
};
