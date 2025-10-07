import { useContext } from "react";
import { StaffContext } from "./Context";

export const useStaff = () => {
  const staffContext = useContext(StaffContext);

  if (!staffContext) {
    throw new Error("useStaff has to be used within <StaffContext>");
  }

  return staffContext;
};
