import { useContext } from "react";
import { ChannelContext } from "./Context";

export const useChannel = () => {
  const channelContext = useContext(ChannelContext);
  if (!channelContext) {
    throw new Error("useChannel has to be used within <ChannelContext>");
  }
  return channelContext;
};
