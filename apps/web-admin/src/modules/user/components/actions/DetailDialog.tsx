import { trpcClient } from "@/libs/trpc-client";
import type { IListUserDto } from "@metube/dto";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Loading,
} from "@metube/ui";
import { useQuery } from "@tanstack/react-query";
import { UserDetail } from "./Detail";
import { useUser } from "../../Contexts/useUser";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListUserDto;
}

export function DetailUserDialog({ onOpenChange, open, currentRow }: Props) {
  const { open: dialogType } = useUser();

  const { isLoading, data } = useQuery({
    queryKey: ["detailUser", currentRow.id],
    queryFn: () => trpcClient.user.detail.query({ id: currentRow.id }),
    enabled: dialogType === "detail",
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
          <DialogTitle>User Details</DialogTitle>
          <DialogDescription>
            Detailed information about Alex Johnson
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="py-8 text-center text-muted-foreground">
            <Loading className="h-fit" />
          </div>
        ) : !data ? (
          <div className="py-8 text-center text-destructive">
            User data not found.
          </div>
        ) : (
          <UserDetail
            data={data}
            onOpenChange={onOpenChange}
            row={currentRow}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
