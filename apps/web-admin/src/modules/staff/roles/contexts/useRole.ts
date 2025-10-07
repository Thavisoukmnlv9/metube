import { useContext } from "react";
import { RoleContext } from "./Context";

export const useRole = () => {
  const roleContext = useContext(RoleContext);

  if (!roleContext) {
    throw new Error("useRole has to be used within <RoleContext>");
  }

  return roleContext;
};
