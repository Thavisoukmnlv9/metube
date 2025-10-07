import { zodResolver } from "@hookform/resolvers/zod";
import { CreateRoleDto, type ICreateRoleDto } from "@metube/dto";
import {
  Button,
  confirm,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Label,
  ScrollArea,
} from "@metube/ui";
import { useForm } from "react-hook-form";
import { Form } from "@metube/ui";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";
import { useRole } from "../../contexts/useRole";
import { permissions } from "@metube/utils";
import { trpcClient } from "@/libs/trpc-client";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateRoleDialog({ onOpenChange, open }: Props) {
  const {
    query: { refetch },
  } = useRole();

  const form = useForm<ICreateRoleDto>({
    defaultValues: {
      name: "",
      description: "",
      permissions: [],
    },
    resolver: zodResolver(CreateRoleDto),
  });

  const onSubmit = async (values: ICreateRoleDto) => {
    try {
      await trpcClient.role.create.mutate(values);

      form.reset();
      refetch();
      onOpenChange(false);

      toast.success("Role created successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Create Role",
        description:
          "An error occurred while creating the role. Please try again.",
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
          <DialogTitle>Add New Role</DialogTitle>
          <DialogDescription>
            Create a new role with specific permissions.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="grid gap-4 py-4 px-1">
            <Form
              formInstance={form}
              onSubmit={onSubmit}
              showButton={false}
              id="role-form"
              className="grid grid-cols-1 gap-4"
            >
              <Form.Field name="name" label="Role Name">
                <Form.InputGroup.Input placeholder="e.g., Content Manager" />
              </Form.Field>

              <Form.Field
                name="description"
                label="Description"
                required={false}
              >
                <Form.InputGroup.Textarea placeholder="Brief description of this role" />
              </Form.Field>

              <div className="space-y-4">
                <Label className="mb-2">Permissions</Label>
                {permissions.map((category, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-xs font-medium">{category.module}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {category.actions.map((permission) => (
                        <Form.InputGroup.FormCheckbox
                          key={permission.key}
                          name="permissions"
                          label={permission.label}
                          value={permission.key}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Form>
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            form="role-form"
            type="submit"
            loading={form.formState.isSubmitting}
          >
            Create Role
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
