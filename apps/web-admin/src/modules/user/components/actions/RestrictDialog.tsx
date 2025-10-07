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
import { useMemo } from "react";
import { useUser } from "../../Contexts/useUser";
import { RestrictUserForm } from "./RestrictForm";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListUserDto;
}

export const RestrictUserDialog = ({
  onOpenChange,
  open,
  currentRow,
}: Props) => {
  const { open: dialogType } = useUser();

  const { isLoading, data, refetch } = useQuery({
    queryKey: ["restrictType", currentRow.id, dialogType],
    queryFn: () =>
      trpcClient.user.getRestrict.query({
        id: currentRow.id,
        type:
          dialogType === "restrict-channel"
            ? "channel_creation"
            : dialogType === "restrict-comment"
              ? "comment"
              : "content_upload",
      }),
    enabled: dialogType?.startsWith("restrict-") || false,
  });

  const renderDialogHeader = useMemo(() => {
    return dialogType === "restrict-channel" ? (
      <DialogHeader>
        <DialogTitle>Restrict Channel Creation</DialogTitle>
        <DialogDescription>
          Restrict {currentRow.name} ability to create new channels
        </DialogDescription>
      </DialogHeader>
    ) : dialogType === "restrict-comment" ? (
      <DialogHeader>
        <DialogTitle>Restrict Comments</DialogTitle>
        <DialogDescription>
          Restrict {currentRow.name} ability to comment on content
        </DialogDescription>
      </DialogHeader>
    ) : dialogType === "restrict-content" ? (
      <DialogHeader>
        <DialogTitle>Restrict Content Upload</DialogTitle>
        <DialogDescription>
          Restrict {currentRow.name} ability to upload new content
        </DialogDescription>
      </DialogHeader>
    ) : (
      <></>
    );
  }, [currentRow.name, dialogType]);

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state);
      }}
    >
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        {renderDialogHeader}

        {isLoading ? (
          <div className="py-8 text-center text-muted-foreground">
            <Loading className="h-fit" />
          </div>
        ) : (
          <RestrictUserForm
            type={
              dialogType === "restrict-channel"
                ? "channel_creation"
                : dialogType === "restrict-comment"
                  ? "comment"
                  : "content_upload"
            }
            currentRow={currentRow}
            data={
              data
                ? {
                    ...data,
                    expiresAt: data.expiresAt
                      ? new Date(data.expiresAt)
                      : undefined,
                  }
                : null
            }
            onOpenChange={onOpenChange}
            onSuccess={() => {
              refetch();
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
