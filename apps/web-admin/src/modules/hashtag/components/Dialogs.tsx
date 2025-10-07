import { useHashtag } from "../contexts/useHashtag";
import { CreateHashtagDialog } from "./actions/CreateHashtag";
import { DeleteHashtagDialog } from "./actions/DeleteDialog";
import { DetailHashtagDialog } from "./actions/DetailHashtag";
import { EditHashtagDialog } from "./actions/EditDialog";


export function HashtagDialogs() {
  const { open, setOpen, currentRow } = useHashtag();
  return (
    <>
      <CreateHashtagDialog
        key="hashtag-add"
        open={open === "add"}
        onOpenChange={() => setOpen("add")}
      />
      {currentRow && (
        <EditHashtagDialog
          currentRow={currentRow}
          key="hashtag-edit"
          open={open === "edit"}
          onOpenChange={() => setOpen("edit")}
        />
      )}
      {currentRow && (
        <DeleteHashtagDialog
          currentRow={currentRow}
          key="hashtag-delete"
          open={open === "delete"}
          onOpenChange={() => setOpen("delete")}
        />
      )}
      {currentRow?.id && (
        <DetailHashtagDialog
          hashtagId={currentRow.id}
          key="hashtag-detail"
          open={open === "detail"}
          onOpenChange={() => setOpen("detail")}
        />
      )}
    </>
  );
}
