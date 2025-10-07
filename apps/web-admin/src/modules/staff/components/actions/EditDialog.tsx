import { zodResolver } from "@hookform/resolvers/zod";
import {
  UpdateStaffDto,
  type IListStaffDto,
  type IUpdateStaffDto,
} from "@metube/dto";
import {
  Button,
  confirm,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@metube/ui";
import { useForm } from "react-hook-form";
import { Form } from "@metube/ui";
import { trpcClient } from "../../../../libs/trpc-client";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";
import { useStaff } from "../../contexts/useStaff";
import { TRPCClientError } from "@trpc/client";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListStaffDto;
}

export function EditStaffDialog({ onOpenChange, open, currentRow }: Props) {
  const {
    tableQuery: { refetch },
    roleQuery,
  } = useStaff();

  const form = useForm<IUpdateStaffDto>({
    defaultValues: {
      id: currentRow.id,
      imageUrl: currentRow.image || undefined,
      imageFile: undefined,
      name: currentRow.name,
      email: currentRow.email,
      adminRoles: "",
      isActive: currentRow.isActive,
    },
    resolver: zodResolver(UpdateStaffDto),
  });

  const onSubmit = async (values: IUpdateStaffDto) => {
    try {
      if (values.imageFile) {
        // TODO: upload image to s3
      }

      await trpcClient.staff.update.mutate({
        ...values,
        password: values.password || undefined,
      });

      refetch();
      onOpenChange(false);

      toast.success("Staff member updated successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch (err) {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Staff Member",
        description:
          err instanceof TRPCClientError
            ? err.message
            : "An error occurred while updating the staff member. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset();
        onOpenChange(state);
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Staff Member</DialogTitle>
          <DialogDescription>
            Update staff member details and permissions.
          </DialogDescription>
        </DialogHeader>
        <Form
          formInstance={form}
          onSubmit={onSubmit}
          showButton={false}
          id="staff-form"
          className="grid gap-4 py-4"
        >
          <Form.Field name="imageFile" label="Image" required={false}>
            <Form.InputGroup.ImageInput
              placeholder="Click to upload an image"
              className="h-52 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </Form.Field>

          <div className="grid grid-cols-2 gap-4">
            <Form.Field name="name" label="Full Name">
              <Form.InputGroup.Input placeholder="John Doe" />
            </Form.Field>

            <Form.Field name="email" label="Email Address">
              <Form.InputGroup.Input placeholder="john.doe@example.com" />
            </Form.Field>
          </div>

          <Form.Field name="adminRoles" label="Role">
            <Form.InputGroup.Select
              placeholder="Select a role"
              options={roleQuery.data.map(({ id, name }) => ({
                value: id,
                label: name,
              }))}
            />
          </Form.Field>

          <div className="grid grid-cols-2 gap-4">
            <Form.Field
              name="password"
              label="New Password (optional)"
              required={false}
            >
              <Form.InputGroup.PasswordField placeholder="Leave blank to keep current" />
            </Form.Field>

            <Form.Field
              name="confirmPassword"
              label="Confirm New Password"
              required={false}
            >
              <Form.InputGroup.PasswordField placeholder="Leave blank to keep current" />
            </Form.Field>
          </div>

          <div className="flex items-center space-x-2">
            <Form.Field name="isActive">
              <Form.InputGroup.Switch label="Account Active" />
            </Form.Field>
          </div>
        </Form>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            form="staff-form"
            type="submit"
            loading={form.formState.isSubmitting}
          >
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
