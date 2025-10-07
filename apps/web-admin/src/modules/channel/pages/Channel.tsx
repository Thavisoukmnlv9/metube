import { Main } from "@/layouts/components/main";
import ChannelProvider from "../contexts/Provider";
import { ChannelTable } from "../components/Table";
import { Button } from "@metube/ui";
import { Filter } from "lucide-react";

import { useChannel } from "../contexts/useChannel";
import ChannelDialog from "../components/dialog/Dialog";

const ChannelPage = () => {
  return (
    <ChannelProvider>
      <ChannelContent />
      <ChannelDialog />
    </ChannelProvider>
  );
};
const ChannelContent = () => {
  const { setOpen } = useChannel();
  return (
    <Main>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-2xl">Channel Management</h2>
          <p className="text-sm text-muted-foreground">
            Manage all channels on your platform
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setOpen("Filter")}>
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={() => setOpen("Export")}>
            Export
          </Button>
          <Button size="sm" onClick={() => setOpen("Add")}>
            Add Channel
          </Button>
        </div>
      </div>
      <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12"></div>

      <ChannelTable />
    </Main>
  );
};

export default ChannelPage;
