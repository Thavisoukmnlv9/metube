import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateCommentDto, type IUpdateCommentDto } from "@metube/dto";
import {
  Button,
  confirm,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
} from "@metube/ui";

import { useForm } from "react-hook-form";
import { useCommand } from "../../contexts/useComment";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
interface Props {
  readonly open: boolean;
}
export default function BulkDialog({ open }: Props) {
  const {
    selectIds,
    setOpen,
    resetCommentState,
    tableQuery: { refetch },
  } = useCommand();
  const queryClient = useQueryClient();

  const handleResetCache = (ids: string[]) => {
    ids.forEach((item) =>
      queryClient.invalidateQueries({ queryKey: ["comment", item] })
    );
  };
  const form = useForm<IUpdateCommentDto>({
    defaultValues: {
      status: "APPROVED",
      reason: "",
      notes: "",
    },
    resolver: zodResolver(updateCommentDto),
  });

  const onSubmit = async (values: IUpdateCommentDto) => {
    try {
      const data = { ids: [...selectIds], ...values };
      await trpcClient.comment.updateComments.mutate(data);
      form.reset();
      refetch();
      resetCommentState();
      handleResetCache([...selectIds]);
      toast.success("Staff member created successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch (error) {
      console.error("Failed to create staff member:", error);
      confirm({
        title: "Update comment failed",
        description:
          "An error occurred while updating the comment. Please try again.",
        actionText: "Try again",
        CancelProps: {
          className: "hidden",
        },
      });
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={() => {
        form.reset();
        setOpen(null);
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Bulk Actions</DialogTitle>
          <DialogDescription>
            Apply actions to {selectIds.length} selected comments
          </DialogDescription>
        </DialogHeader>
        <Form
          formInstance={form}
          onSubmit={onSubmit}
          showButton={false}
          id="comment-bulkActionForm"
          className="grid gap-4 py-4"
        >
          <Form.Field name="status" label="Select Action">
            <Form.InputGroup.Select
              defaultValue="APPROVE"
              options={[
                { value: "APPROVED", label: "Approve Comments" },
                { value: "FLAGGED", label: "Flag Comments" },
                { value: "SPAM", label: "Mark as Spam" },
                { value: "BANNED", label: "Remove Comments" },
              ]}
            />
          </Form.Field>
          <Form.Field name="reason" label="Reason">
            <Form.InputGroup.Select
              options={[
                { value: "Routine Moderation", label: "Routine Moderation" },
                {
                  value: "Community Guidelines Violation",
                  label: "Community Guidelines Violation",
                },
                { value: "Spam Content", label: "Spam Content" },
                { value: "Other", label: "Other" },
              ]}
            />
          </Form.Field>
          <Form.Field name="notes" label="Additional notes">
            <Form.InputGroup.Textarea placeholder="Enter additional detail..."></Form.InputGroup.Textarea>
          </Form.Field>
        </Form>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              setOpen(null);
            }}
          >
            Cancel
          </Button>
          <Button
            form="comment-bulkActionForm"
            type="submit"
            loading={form.formState.isSubmitting}
          >
            Apply to {selectIds.length} Comments
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
