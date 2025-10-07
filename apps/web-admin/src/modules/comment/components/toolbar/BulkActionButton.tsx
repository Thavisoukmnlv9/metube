import { Button } from "@metube/ui";
import { useCommand } from "../../contexts/useComment";

export default function BulkActionButton() {
  const { setOpen, selectIds } = useCommand();
  return (
    <Button
      className="mr-2"
      disabled={selectIds.length <= 0}
      onClick={() => {
        setOpen("bulk");
      }}
    >
      Bulk Account ({selectIds.length})
    </Button>
  );
}
