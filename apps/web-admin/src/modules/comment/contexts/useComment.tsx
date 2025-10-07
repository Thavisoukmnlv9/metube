import { useContext } from "react";
import { CommentContext } from "./Context";

export const useCommand = () => {
  const commentContext = useContext(CommentContext);
  if (!commentContext) {
    throw new Error("useComment has to be used within <CommentContext>");
  }
  return commentContext;
};
