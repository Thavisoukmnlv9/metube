import { DataTable } from "@metube/ui";
import { useCommand } from "../contexts/useComment";
import { CommentColumns } from "./Columns";
import CommentToolbar from "./toolbar";

const CommentTable = () => {
  const {
    tableQuery: { data, isLoading, isPending, isFetching, error },
    stateAndOnChanges,
    setSelectIds,
    rowSelection,
    setRowSelection,
  } = useCommand();

  return (
    <DataTable
      columns={CommentColumns}
      renderToolbar={(table) => <CommentToolbar table={table} />}
      data={data?.data ?? []}
      rowCount={data?.total}
      isLoading={isLoading}
      isPending={isPending}
      isFetching={isFetching}
      error={error}
      {...stateAndOnChanges}
      rowSelection={rowSelection}
      onRowSelectionChange={(rows, newSelection) => {
        setRowSelection(newSelection);
        setSelectIds(rows.map((r) => r.id));
      }}
    />
  );
};

export default CommentTable;
