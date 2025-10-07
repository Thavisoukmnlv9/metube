import VideoToolbar from './Toolbar';
import { videoColumns } from './Columns';
import { DataTable } from '@metube/ui';
import { useVideo } from '../contexts/useVideo';


const VideoTable = () => {
  const { tableQuery: { data, isLoading, isPending, isFetching, error }, stateAndOnChanges, } = useVideo();
  return (
    <DataTable
      columns={videoColumns}
      data={data?.data ?? []}
      rowCount={data?.total}
      {...stateAndOnChanges}
      renderToolbar={(table) => <VideoToolbar table={table} />}
      isLoading={isLoading}
      isPending={isPending}
      isFetching={isFetching}
      error={error}
    />
  );
};
export default VideoTable;
