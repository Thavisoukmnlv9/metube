import { useContext } from "react";
import { CategoryContext } from "./Context";

export const useCategory = () => {
  const categoryContext = useContext(CategoryContext);

  if (!categoryContext) {
    throw new Error("category has to be used within <categoryContext>");
  }

  return categoryContext;
};
