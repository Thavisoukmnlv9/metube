import { trpcClient } from "@/libs/trpc-client";
import type { IListUserDto } from "@metube/dto";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Loading,
} from "@metube/ui";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "../../Contexts/useUser";
import { ListUserChannels } from "./ListChannels";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListUserDto;
}

export function UserChannelsDialog({ onOpenChange, open, currentRow }: Props) {
  const { open: dialogType } = useUser();

  const { isLoading, data, error } = useQuery({
    queryKey: ["channelUser", currentRow.id],
    queryFn: () => trpcClient.user.listChannels.query({ id: currentRow.id }),
    enabled: dialogType === "channel",
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state);
      }}
    >
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{currentRow.name} Channels</DialogTitle>
          <DialogDescription>
            Manage all channels owned by this user
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <div className="py-8 text-center text-muted-foreground">
            <Loading className="h-fit" />
          </div>
        ) : error ? (
          <div className="py-8 text-center text-destructive">
            Failed to load channels: {error.message}
          </div>
        ) : (
          <ListUserChannels data={data} />
        )}
        <DialogFooter className="flex justify-between">
          <Button variant="default" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
