import { useContext } from "react";
import { VideoContext } from "./Context";

export const useVideo = () => {
  const staffContext = useContext(VideoContext);

  if (!staffContext) {
    throw new Error("video has to be used within <StaffContext>");
  }

  return staffContext;
};
