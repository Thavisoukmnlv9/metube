import { useMemo } from "react";

import type { Table } from "@tanstack/react-table";
import { DataTableToolbar } from "@metube/ui";

import FilterSelect from "./FilterSelect";
import type { IListChannelDto } from "@metube/dto";
import BulkAction from "../BulkAction";
import { useChannel } from "../../contexts/useChannel";

interface ChannelToolbarProps {
  table: Table<IListChannelDto>;
}

const ChannelToolbar = ({ table }: ChannelToolbarProps) => {
  const { selectIds } = useChannel();
  const timeOptions = useMemo(
    () => [
      { value: "ALL", label: "All Statuses" },
      { value: "ACTIVE", label: "Active" },
      { value: "SUSPENDED", label: "Suspended" },
      { value: "BANNED", label: "Banned" },
    ],
    []
  );

  const sortOptions = useMemo(
    () => [
      { value: "ALL", label: "All" },
      { value: "VERIFIED", label: "Verified" },
      { value: "UNVERIFIED", label: "Unverified" },
    ],
    []
  );

  return (
    <DataTableToolbar
      table={table}
      renderSlot={() => (
        <div className="flex">
          <FilterSelect
            defaultValue="ALL"
            filterKey="status"
            placeholder="Select a status"
            options={timeOptions}
          />
          <FilterSelect
            defaultValue="ALL"
            filterKey="verify"
            placeholder="Select a verify status"
            options={sortOptions}
          />
        </div>
      )}
      componentBottom={<BulkAction selectIds={selectIds} />}
    />
  );
};

export default ChannelToolbar;
