import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { BanUserDto, type IBanUserDto, type IListUserDto } from "@metube/dto";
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
import { useUser } from "../../Contexts/useUser";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListUserDto;
}

export const BanUserDialog = ({ onOpenChange, open, currentRow }: Props) => {
  const {
    tableQuery: { refetch },
  } = useUser();

  const form = useForm<IBanUserDto>({
    defaultValues: {
      id: currentRow.id,
    },
    resolver: zodResolver(BanUserDto),
  });

  const onSubmit = async (values: IBanUserDto) => {
    try {
      await trpcClient.user.ban.mutate(values);

      form.reset();
      refetch();
      onOpenChange(false);

      toast.success("User banned successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Ban User",
        description:
          "An error occurred while banning the user. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state);
      }}
    >
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Ban User</DialogTitle>
          <DialogDescription>
            Are you sure you want to ban {currentRow.name}?
          </DialogDescription>
        </DialogHeader>
        <Form
          formInstance={form}
          onSubmit={onSubmit}
          showButton={false}
          id="ban-user-form"
          className="space-y-4"
        >
          <Form.Field name="rea" label="Reason for ban">
            <Form.InputGroup.Select
              placeholder="Select reason"
              options={[
                { value: "violation", label: "Community Guidelines Violation" },
                { value: "spam", label: "Spam or Misleading Content" },
                { value: "harassment", label: "Harassment or Bullying" },
                { value: "copyright", label: "Copyright Infringement" },
                { value: "other", label: "Other" },
              ]}
            />
          </Form.Field>

          <Form.Field name="note" label="Additional notes" required={false}>
            <Form.InputGroup.Textarea placeholder="Enter additional details about the ban..." />
          </Form.Field>

          <Form.Field name="duration" label="Ban duration">
            <Form.InputGroup.Select
              placeholder="Select duration"
              options={[
                { value: "temporary", label: "Temporary (7 days)" },
                { value: "permanent", label: "Permanent" },
              ]}
            />
          </Form.Field>
        </Form>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button form="ban-user-form" type="submit">
            Confirm Ban
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
