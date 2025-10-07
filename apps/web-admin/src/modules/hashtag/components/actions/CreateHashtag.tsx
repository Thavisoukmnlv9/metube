import { zodResolver } from "@hookform/resolvers/zod";
import { confirm, FormDialog } from "@metube/ui";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";
import { trpcClient } from "@/libs/trpc-client";
import { useHashtag } from "../../contexts/useHashtag";
import { useForm } from "react-hook-form";
import { hashtagSchema, type ICreateHashtagDto } from "@metube/dto";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function useHashtagForm({
  refetch,
  onOpenChange,
}: {
  refetch: () => void;
  onOpenChange: (open: boolean) => void;
}) {
  const form = useForm<ICreateHashtagDto>({
    defaultValues: {
      name: "",
      status: "ACTIVE",
      isFeatured: false,
      manuallySetTrending: false,
    },
    resolver: zodResolver(hashtagSchema),
  });

  const onSubmit = async (data: ICreateHashtagDto) => {
    try {
      await trpcClient.hashtag.create.mutate(data);
      form.reset();
      refetch();
      toast.success(`Hashtag "${data.name}" created successfully!`, {
        icon: <CheckCircle className="text-success size-4" />,
      });
      onOpenChange(false);
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Create Hashtag",
        description:
          "An error occurred while creating the hashtag. Please check the details and try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };
  return { form, onSubmit };
}

export function CreateHashtagDialog({ onOpenChange, open }: Props) {
  const {
    tableQuery: { refetch },
  } = useHashtag();
  const { form, onSubmit } = useHashtagForm({ refetch, onOpenChange });

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      formInstance={form}
      onSubmit={onSubmit}
      title="Add New Hashtag"
      description="Create a new hashtag or promote an existing one."
      id="hashtag-form"
      className="max-w-md"
    >
      <FormDialog.Field
        name="name"
        label="Hashtag Name"
      >
        <FormDialog.InputGroup.Input />
      </FormDialog.Field>

      <FormDialog.Field name="status" label="Status">
        <FormDialog.InputGroup.Select
          options={[
            { label: "Active", value: "ACTIVE" },
            { label: "Branded", value: "BRANDED" },
          ]}
        />
      </FormDialog.Field>
      <FormDialog.Field name="isFeatured">
        <FormDialog.InputGroup.Switch label="Featured Hashtag" />
      </FormDialog.Field>
    </FormDialog>
  );
}
