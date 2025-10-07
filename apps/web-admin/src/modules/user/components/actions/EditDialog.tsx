import { type IListUserDto } from "@metube/dto";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Loading,
} from "@metube/ui";
import { trpcClient } from "../../../../libs/trpc-client";
import UserFormEdit from "./FormEdit";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "../../Contexts/useUser";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListUserDto;
}

export function EditUserDialog({ onOpenChange, open, currentRow }: Props) {
  const { open: dialogType } = useUser();

  const { isLoading, data, refetch } = useQuery({
    queryKey: ["editUser", currentRow.id],
    queryFn: () => trpcClient.user.getEdit.query({ id: currentRow.id }),
    enabled: dialogType === "edit",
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
          <DialogTitle>Create User Account</DialogTitle>
          <DialogDescription>
            Fill in the details to create a new user account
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
          <UserFormEdit
            onOpenChange={() => {
              onOpenChange(false);
            }}
            data={data}
            onSuccess={() => {
              refetch();
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
