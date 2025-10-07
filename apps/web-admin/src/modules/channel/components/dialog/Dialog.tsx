import { useChannel } from "../../contexts/useChannel";
import AddDialog from "./Add";

import EditDialog from "./Edit";
import ExportDialog from "./Export";
import FilterDialog from "./Filter";
import SuspendDialog from "./Suspend";
import ViewDialog from "./View";

export default function ChannelDialog() {
  const { open, currentRow } = useChannel();
  return (
    <>
      <AddDialog open={open === "Add"} />
      <ExportDialog open={open === "Export"} />
      <FilterDialog open={open === "Filter"} />
      {currentRow && (
        <EditDialog open={open === "Edit"} currentRow={currentRow} />
      )}
      {currentRow && (
        <ViewDialog open={open === "View"} currentRow={currentRow} />
      )}
      {currentRow && (
        <SuspendDialog open={open === "Suspend"} currentRow={currentRow} />
      )}
    </>
  );
}
