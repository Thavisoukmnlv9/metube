import { Tabs, TabsList, TabsTrigger } from "@metube/ui";
import CommentTable from "./Table";

import { commentRoute } from "../routes";
import { useCommand } from "../contexts/useComment";
import { useCallback, useMemo } from "react";

const CommentTabs = () => {
  const { tabValue } = useCommand();
  const nav = commentRoute.useNavigate();
  const search = commentRoute.useSearch();

  const handleTabChange = useCallback(
    (value: string) => {
      nav({ search: { ...search, tab: value } });
    },
    [nav, search]
  );

  const memoizedTabs = useMemo(() => {
    return (
      <Tabs
        defaultValue={"ALL"}
        className="w-full mt-1"
        onValueChange={(value) => {
          handleTabChange(value);
        }}
        value={tabValue}
      >
        <TabsList className="grid w-full grid-cols-5 mb-4">
          <TabsTrigger value="ALL">All Comments</TabsTrigger>
          <TabsTrigger value="APPROVED">Approved</TabsTrigger>
          <TabsTrigger value="PENDING">Pending</TabsTrigger>
          <TabsTrigger value="FLAGGED">Flagged</TabsTrigger>
          <TabsTrigger value="SPAM">Spam</TabsTrigger>
        </TabsList>
        <CommentTable />
      </Tabs>
    );
  }, [nav, search, tabValue]);

  return memoizedTabs;
};

export default CommentTabs;
