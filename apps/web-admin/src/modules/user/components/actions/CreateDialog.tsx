import { zodResolver } from "@hookform/resolvers/zod";
import { CreateUserDto, type ICreateUserDto } from "@metube/dto";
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
import { useFieldArray, useForm } from "react-hook-form";
import { Form } from "@metube/ui";
import { trpcClient } from "../../../../libs/trpc-client";
import { toast } from "sonner";
import { CheckCircle, PlusIcon, Trash2Icon } from "lucide-react";
import { useUser } from "../../Contexts/useUser";
import { UserFormSection } from "./FormSection";
import { countriesOption } from "@metube/utils";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateUserDialog({ onOpenChange, open }: Props) {
  const {
    tableQuery: { refetch },
  } = useUser();

  const form = useForm<ICreateUserDto>({
    defaultValues: {
      imageUrl: "",
      name: "",
      email: "",
      bio: "",
      country: "",
      gender: "OTHER", // ensure this is always set to a valid value
      links: [{ link: "" }],
      username: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(CreateUserDto),
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "links",
  });

  const onSubmit = async (values: ICreateUserDto) => {
    try {
      // TODO: upload image to s3

      await trpcClient.user.create.mutate(values);

      form.reset();
      refetch();

      toast.success("User created successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Create User",
        description:
          "An error occurred while creating the User. Please try again.",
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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create User Account</DialogTitle>
          <DialogDescription>
            Fill in the details to create a new user account
          </DialogDescription>
        </DialogHeader>
        <Form
          formInstance={form}
          onSubmit={onSubmit}
          showButton={false}
          id="user-form"
          className="grid gap-4"
        >
          <UserFormSection title="Profile Information">
            <div className="flex flex-col sm:flex-row gap-x-6">
              <Form.Field name="imageFile" label="Image" required={false}>
                <Form.InputGroup.ImageInput className="size-36 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </Form.Field>

              <div className="flex-1 mt-4">
                <Form.Field name="name" label="Full Name">
                  <Form.InputGroup.Input
                    placeholder="John Doe"
                    className="mb-4"
                  />
                </Form.Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Form.Field name="gender" label="Gender">
                    <Form.InputGroup.Select
                      options={[
                        { label: "Male", value: "MALE" },
                        { label: "Female", value: "FEMALE" },
                        { label: "Other", value: "OTHER" },
                      ]}
                    />
                  </Form.Field>

                  <Form.Field name="dob" label="Date of Birth">
                    <Form.InputGroup.DatePicker />
                  </Form.Field>
                </div>
              </div>
            </div>

            <Form.Field name="country" label="Country" required={false}>
              <Form.InputGroup.VirtualizerCombobox
                options={countriesOption}
                placeholder="Select your country"
              />
            </Form.Field>

            <Form.Field name="bio" label="Bio" required={false}>
              <Form.InputGroup.Textarea />
            </Form.Field>
          </UserFormSection>

          <UserFormSection title="Basic Information">
            <Form.Field name="email" label="Email Address">
              <Form.InputGroup.Input placeholder="john.doe@example.com" />
            </Form.Field>

            <Form.Field name="username" label="Username">
              <Form.InputGroup.Input placeholder="username" />
            </Form.Field>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Field name="password" label="Password">
                <Form.InputGroup.PasswordField />
              </Form.Field>

              <Form.Field name="confirmPassword" label="Confirm Password">
                <Form.InputGroup.PasswordField />
              </Form.Field>
            </div>
          </UserFormSection>

          <UserFormSection
            title="Social Links"
            cornerHint={
              <Button
                type="button"
                onClick={() => append({ link: "" })}
                variant={"outline"}
              >
                <PlusIcon /> Add Link
              </Button>
            }
          >
            {fields.map((_, idx) => (
              <div key={idx} className="flex items-end gap-2">
                <div className="flex-1">
                  <Form.Field
                    key={_.id}
                    name={`links.${idx}.link`}
                    label="Social Links"
                    required={false}
                  >
                    <Form.InputGroup.Input />
                  </Form.Field>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(idx)}
                  disabled={fields.length === 1 && idx === 0}
                >
                  <Trash2Icon className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            ))}
          </UserFormSection>
        </Form>
        <DialogFooter className="gap-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            form="user-form"
            type="submit"
            loading={form.formState.isSubmitting}
          >
            Create User
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
