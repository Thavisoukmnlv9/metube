import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@metube/ui";

import { useCommand } from "../../contexts/useComment";

import type { IListCommentDto } from "@metube/dto";

import { useOneComment } from "../../services/fetchOneViewComment";
import ViewDialogContent from "./ViewDialogContent";
import { ViewDialogSkeleton } from "./ViewDialogSkeleton";

export interface Props {
  open: boolean;
  row: IListCommentDto;
}
export default function ViewDialog({ open, row }: Props) {
  const { setOpen } = useCommand();
  const { data, isLoading, error } = useOneComment({ id: row.id });

  if (error) return <div>Error loading comment.</div>;
  return (
    <Dialog
      open={open}
      onOpenChange={() => {
        setOpen(null);
      }}
    >
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Comment Details</DialogTitle>
          <DialogDescription>
            Detailed information about this comment
          </DialogDescription>
        </DialogHeader>
        {isLoading && <ViewDialogSkeleton />}
        {data && <ViewDialogContent data={data} />}
      </DialogContent>
    </Dialog>
  );
}
