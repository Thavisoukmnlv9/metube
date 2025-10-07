import {
  Badge,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@metube/ui";
type Props = {
  strike: number;
};
export default function TooltipStrikes({ strike }: Props) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="destructive" className="px-1.5 text-white bg-red-500">
            {strike}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>{strike} Content Strikes</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
