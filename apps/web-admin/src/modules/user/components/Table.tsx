import { DataTable, DataTableToolbar } from "@metube/ui";
import { userColumns } from "./Columns";
import { useUser } from "../Contexts/useUser";

const UserTable = () => {
  const {
    tableQuery: { data, isLoading, isPending, isFetching, error },
    stateAndOnChanges,
  } = useUser();

  return (
    <DataTable
      columns={userColumns}
      data={data?.data ?? []}
      rowCount={data?.total}
      {...stateAndOnChanges}
      renderToolbar={(table) => <DataTableToolbar table={table} />}
      isLoading={isLoading}
      isPending={isPending}
      isFetching={isFetching}
      error={error}
    />
  );
};

export default UserTable;
