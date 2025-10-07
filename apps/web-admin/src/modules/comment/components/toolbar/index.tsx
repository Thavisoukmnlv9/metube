import { useMemo, useState } from "react";
import type { IListCommentDto } from "@metube/dto";
import type { Table } from "@tanstack/react-table";
import { DataTableToolbar } from "@metube/ui";

import BulkActionButton from "./BulkActionButton";
import FilterCheckbox, { type FilterCheckboxOption } from "./FilterCheckbox";
import FilterSelect from "./FilterSelect";

interface CommentToolbarProps {
  table: Table<IListCommentDto>;
}

const CommentToolbar = ({ table }: CommentToolbarProps) => {
  const timeOptions = useMemo(
    () => [
      { value: "24h", label: "Last 24 Hours" },
      { value: "7d", label: "Last 7 Days" },
      { value: "30d", label: "Last 30 Days" },
    ],
    []
  );

  const sortOptions = useMemo(
    () => [
      { value: "createdAt.desc", label: "Newest First" },
      { value: "createdAt.asc", label: "Oldest First" },
      { value: "likeCount.desc", label: "Most Likes" },
      { value: "flags.desc", label: "Most Flags" },
      { value: "commentCount.desc", label: "Most Replies" },
    ],
    []
  );

  const [optionsStatus] = useState<FilterCheckboxOption[]>([
    { id: "APPROVED", label: "Approved", checked: false },
    { id: "PENDING", label: "Pending", checked: false },
    { id: "FLAGGED", label: "Flagged", checked: false },
    { id: "SPAM", label: "Spam", checked: false },
  ]);

  const handleStatusChange = (checkedOptions: FilterCheckboxOption[]) => {
    const listStatus = checkedOptions.map((opt) => opt.id);
    table.getColumn("status")?.setFilterValue(listStatus);
  };

  return (
    <DataTableToolbar
      table={table}
      renderSlot={() => (
        <div className="flex justify-between w-full">
          <div className="flex gap-2">
            <FilterSelect
              defaultValue="24h"
              filterKey="date"
              placeholder="Date Range"
              options={timeOptions}
            />
            <FilterCheckbox
              label="By Status"
              options={optionsStatus}
              onChange={handleStatusChange}
            />
          </div>
          <div className="flex gap-2">
            <FilterSelect
              defaultValue="createdAt.desc"
              filterKey="sorting"
              placeholder="Sort by"
              options={sortOptions}
            />
            <BulkActionButton />
          </div>
        </div>
      )}
    />
  );
};

export default CommentToolbar;
