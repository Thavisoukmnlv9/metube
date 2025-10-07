import { zodResolver } from "@hookform/resolvers/zod";
import { CreateStaffDto, type ICreateStaffDto } from "@metube/dto";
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

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateStaffDialog({ onOpenChange, open }: Props) {
  const {
    tableQuery: { refetch },
    roleQuery,
  } = useStaff();

  const form = useForm<ICreateStaffDto>({
    defaultValues: {
      imageUrl: undefined,
      imageFile: undefined,
      name: "",
      email: "",
      adminRoles: "",
      password: "",
      confirmPassword: "",
      isActive: true,
    },
    resolver: zodResolver(CreateStaffDto),
  });

  const onSubmit = async (values: ICreateStaffDto) => {
    try {
      // TODO: upload image to s3

      await trpcClient.staff.create.mutate(values);

      form.reset();
      refetch();

      toast.success("Staff member created successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Create Staff Member",
        description:
          "An error occurred while creating the staff member. Please try again.",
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
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Staff Member</DialogTitle>
          <DialogDescription>
            Create a new staff account with specific role and permissions.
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
            <Form.Field name="password" label="Password">
              <Form.InputGroup.PasswordField />
            </Form.Field>

            <Form.Field name="confirmPassword" label="Confirm Password">
              <Form.InputGroup.PasswordField />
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
            Add Staff Member
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
