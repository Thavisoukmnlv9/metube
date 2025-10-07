import React from "react";
import BulkDialog from "./actions/BulkDialog";
import { useCommand } from "../contexts/useComment";
import ViewDialog from "./actions/ViewDialog";
import RemoveCommentDialog from "./actions/RemoveCommentDialog";

export default function CommentDialog() {
  const { open, currentRow } = useCommand();

  return (
    <>
      <BulkDialog open={open === "bulk"} />
      {currentRow && <ViewDialog open={open === "view"} row={currentRow} />}
      {currentRow && (
        <RemoveCommentDialog open={open === "remove"} row={currentRow} />
      )}
    </>
  );
}
