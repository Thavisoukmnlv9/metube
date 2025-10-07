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

import type { Props } from "./ViewDialog";
import { useCommand } from "../../contexts/useComment";
import { useForm } from "react-hook-form";
import { updateCommentDto, type IUpdateCommentDto } from "@metube/dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { trpcClient } from "@/libs/trpc-client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

export default function RemoveCommentDialog({ open, row }: Props) {
  const form = useForm<IUpdateCommentDto>({
    defaultValues: {
      status: "APPROVED",
      reason: "",
      notes: "",
    },
    resolver: zodResolver(updateCommentDto),
  });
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
  const onSubmit = async (values: IUpdateCommentDto) => {
    try {
      await trpcClient.comment.updateComment.mutate({
        id: row.id,
        ...values,
        status: "BANNED",
      });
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
        setOpen(null);
      }}
    >
      <DialogContent className="max-w-md">
        <Form
          formInstance={form}
          onSubmit={onSubmit}
          showButton={false}
          id="comment-remove"
          className="grid gap-4 py-4"
        >
          <DialogHeader>
            <DialogTitle>Remove Comment</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove this comment? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="p-4 bg-muted rounded-lg my-4">
            <p className="text-sm whitespace-pre-wrap line-clamp-3">
              {row.content}
            </p>
          </div>
          <div className="space-y-4">
            <Form.Field
              name="reason"
              label="Reason for removal"
              required={false}
            >
              <Form.InputGroup.Select
                defaultValue="Community Guidelines Violation"
                options={[
                  {
                    value: "Community Guidelines Violation",
                    label: "Community Guidelines Violation",
                  },
                  {
                    value: "Spam or Misleading Content",
                    label: "Spam or Misleading Content",
                  },
                  {
                    value: "Harassment or Bullying",
                    label: "Harassment or Bullying",
                  },
                  {
                    value: "Inappropriate Content",
                    label: "Inappropriate Content",
                  },
                  { value: "Other", label: "Other" },
                ]}
              />
            </Form.Field>
            <Form.Field name="notes" label="Additional notes">
              <Form.InputGroup.Textarea placeholder="Enter additional details about the removal..."></Form.InputGroup.Textarea>
            </Form.Field>

            {/* <div className="flex items-center space-x-2">
              <Checkbox id="removeAllSimilar" />
              <Label htmlFor="removeAllSimilar">
                Remove similar comments from this user
              </Label>
            </div> */}
          </div>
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
              variant="destructive"
              form="comment-remove"
              type="submit"
              loading={form.formState.isSubmitting}
            >
              Remove Comment
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
