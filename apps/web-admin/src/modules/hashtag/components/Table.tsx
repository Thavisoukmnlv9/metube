import CategoryToolbar from './Toolbar';
import { DataTable } from '@metube/ui';
import { useHashtag } from '../contexts/useHashtag';
import { categoryColumns } from './Columns';


const HashtagTable = () => {
  const { tableQuery: { data, isLoading, isPending, isFetching, error }, stateAndOnChanges, } = useHashtag();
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

export default HashtagTable;
