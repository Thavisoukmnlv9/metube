import { useContext } from "react";
import { HashtagContext } from "./Context";

export const useHashtag = () => {
  const hashtagContext = useContext(HashtagContext);
  if (!hashtagContext) {
    throw new Error("hashtag has to be used within <hashtagContext>");
  }
  return hashtagContext;
};
