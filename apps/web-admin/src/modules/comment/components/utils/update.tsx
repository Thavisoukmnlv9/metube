import { trpcClient } from "@/libs/trpc-client";
import type { IUpdateCommentDto } from "@metube/dto";
import { confirm } from "@metube/ui";

interface HandleUpdateProps {
  id: string;
  update: IUpdateCommentDto;
  resetCommentAndUpdateTable: () => void;
}

export const handleUpdate = async ({
  id,
  update,
  resetCommentAndUpdateTable,
}: HandleUpdateProps) => {
  try {
    await trpcClient.comment.updateComment.mutate({
      id,
      ...update,
    });

    resetCommentAndUpdateTable();
  } catch (error) {
    console.error("Failed to update comment:", error);
    confirm({
      title: "Update Comment Failed",
      description:
        "An error occurred while updating the comment. Please try again.",
      actionText: "Try Again",
      CancelProps: {
        className: "hidden",
      },
    });
  }
};
