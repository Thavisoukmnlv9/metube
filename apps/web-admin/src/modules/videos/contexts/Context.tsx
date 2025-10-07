import type { IListVideosDto } from "@metube/dto";
import type { DefinedUseQueryResult } from "@tanstack/react-query";
import { createContext } from "react";
import type { Returns } from "tanstack-table-search-params";

export type VideoDialogType = "add" | "edit" | "detail" | "delete";

interface VideoContextType {
  open: VideoDialogType | null;
  setOpen: (str: VideoDialogType | null) => void;
  currentRow: IListVideosDto | null;
  setCurrentRow: React.Dispatch<React.SetStateAction<IListVideosDto | null>>;
  stateAndOnChanges: Returns;
  tableQuery: DefinedUseQueryResult<
    {
      data: IListVideosDto[];
      total: number;
    },
    Error
  >;
}

export const VideoContext = createContext<VideoContextType | null>(null);
