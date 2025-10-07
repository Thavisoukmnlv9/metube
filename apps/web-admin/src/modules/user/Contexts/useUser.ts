import { useContext } from "react";
import { UserContext } from "./Context";

export const useUser = () => {
  const userContext = useContext(UserContext);

  if (!userContext) {
    throw new Error("useUser has to be used within <UserContext>");
  }

  return userContext;
};
