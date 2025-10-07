import { DataTable } from "@metube/ui";

import { ChannelColumns } from "./column/Columns";
import { useChannel } from "../contexts/useChannel";
import ChannelToolbar from "./toolbar";

export const ChannelTable = () => {
  const {
    stateAndOnChanges,
    tableQuery: { data, isLoading, isPending, isFetching, error },
    setSelectIds,
    rowSelection,
    setRowSelection,
  } = useChannel();
  return (
    <DataTable
      columns={ChannelColumns}
      data={data?.data ?? []}
      rowCount={data?.total}
      isLoading={isLoading}
      isPending={isPending}
      isFetching={isFetching}
      error={error}
      renderToolbar={(table) => <ChannelToolbar table={table} />}
      {...stateAndOnChanges}
      rowSelection={rowSelection}
      onRowSelectionChange={(rows, newSelection) => {
        setRowSelection(newSelection);
        setSelectIds(rows.map((r) => r.id));
      }}
    />
  );
};
