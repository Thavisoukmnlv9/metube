import CategoryToolbar from './Toolbar';
import { DataTable } from '@metube/ui';
import { useCategory } from '../contexts/useCategory';
import { categoryColumns } from './Columns';


const CategoryTable = () => {
  const { tableQuery: { data, isLoading, isPending, isFetching, error }, stateAndOnChanges, } = useCategory();
  return (
    <DataTable
      columns={categoryColumns}
      data={data?.data ?? []}
      rowCount={data?.total}
      {...stateAndOnChanges}
      renderToolbar={(table) => <CategoryToolbar table={table} />}
      isLoading={isLoading}
      isPending={isPending}
      isFetching={isFetching}
      error={error}
    />
  );
};

export default CategoryTable;
