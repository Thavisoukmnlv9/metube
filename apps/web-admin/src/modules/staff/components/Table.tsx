import { DataTable } from "@metube/ui";
import { staffColumns } from "./Columns";
import StaffToolbar from "./Toolbar";
import { useStaff } from "../contexts/useStaff";

const StaffTable = () => {
  const {
    tableQuery: { data, isLoading, isPending, isFetching, error },
    stateAndOnChanges,
  } = useStaff();

  return (
    <DataTable
      columns={staffColumns}
      data={data?.data ?? []}
      rowCount={data?.total}
      {...stateAndOnChanges}
      renderToolbar={(table) => <StaffToolbar table={table} />}
      isLoading={isLoading}
      isPending={isPending}
      isFetching={isFetching}
      error={error}
    />
  );
};

export default StaffTable;
