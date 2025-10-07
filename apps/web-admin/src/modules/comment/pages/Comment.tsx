import { Main } from "@/layouts/components/main";

import { CommentSummaryGrid } from "../components/CommentStatesGrid";
import CommentProvider from "../contexts/Provider";

import CommentDialog from "../components/CommentDialog";
import CommentTabs from "../components/CommentTab";

const CommentPage = () => {
  return (
    <CommentProvider>
      <CommentContent />
      <CommentDialog />
    </CommentProvider>
  );
};

const CommentContent = () => {
  return (
    <Main>
      <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Comments</h2>
        </div>
      </div>
      <CommentSummaryGrid />
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12"></div>

      <CommentTabs />
    </Main>
  );
};

export default CommentPage;
