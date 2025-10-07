import { useVideo } from "../contexts/useVideo";
import { CreateVideoDialog } from "./actions/CreateVideo";
import { EditVideoDialog } from "./actions/EditVideo";

export function VideoDialogs() {
  const { open, setOpen, currentRow } = useVideo();
  return (
    <>
      <CreateVideoDialog
        key="video-add"
        open={open === "add"}
        onOpenChange={() => setOpen("add")}
      />
      {currentRow && (
        <EditVideoDialog
          currentRow={currentRow}
          key="video-edit"
          open={open === "edit"}
          onOpenChange={() => setOpen("edit")}
        />
      )}
    </>
  );
}
