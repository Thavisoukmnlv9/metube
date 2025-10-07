import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@metube/ui";
import { Check } from "lucide-react";
import React from "react";

export default function TooltipVerify() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Check className="h-4 w-4 text-blue-500" />
        </TooltipTrigger>
        <TooltipContent>
          <p>Verified Channel</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
