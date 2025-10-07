import type { Props } from "./type";
import { confirm, FormDialog, Label, Separator } from "@metube/ui";
import { useChannel } from "../../contexts/useChannel";
import { useForm } from "react-hook-form";
import { countriesOption } from "@metube/utils";
import { statusOption, verifiedOption } from "../../utils/option";
import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createChannelWithAccountDto,
  type ICreateChannelWithAccountDto,
} from "@metube/dto";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

export default function AddDialog({ open }: Props) {
  const {
    setOpen,
    resetState,
    tableQuery: { refetch },
  } = useChannel();
  const form = useForm<ICreateChannelWithAccountDto>({
    defaultValues: {
      channelName: "",
      userId: "",
      contentTypeId: "",
      description: "",
      status: "ACTIVE",
      verified: "UNVERIFIED",
      keywords: [],
      country: "",
      channelImage: undefined,
    },
    resolver: zodResolver(createChannelWithAccountDto),
  });

  const onSubmit = async () => {
    try {
      const a = await trpcClient.channel.create.mutate({
        ...form.watch(),
        channelImage: "",
      });
      console.log("a", a);
      form.reset();
      refetch();
      resetState();
      toast.success("Staff member created successfully!", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch (error) {
      let errorMessage =
        "An error occurred while creating the staff member. Please try again.";
      if (error instanceof Error) errorMessage = error.message;

      confirm({
        actionText: "Retry",
        title: "Failed to Create Staff Member",
        description: errorMessage,
        CancelProps: { className: "hidden" },
      });
    }
  };
  return (
    <FormDialog
      open={open}
      onOpenChange={() => setOpen(null)}
      formInstance={form}
      onSubmit={onSubmit}
      className="channel-add-dialog"
      title="Create New Channel"
      description="Fill in the details below to create a new channel."
    >
      <div className="grid gap-2 py-4 mx-4">
        <div className="flex flex-col items-center justify-center ">
          <FormDialog.Field name="channelImage">
            <FormDialog.InputGroup.ImageInput
              placeholder="Click to upload an image"
              className="h-32 w-32 rounded-full bg-muted flex items-center justify-center"
            />
          </FormDialog.Field>
          <Label className="text-lg font-bold my-2">Channel Image</Label>
        </div>

        <div className=" grid grid-cols-2 gap-4">
          <FormDialog.Field name="channelName" label="Channel Name">
            <FormDialog.InputGroup.Input placeholder="Enter channel name" />
          </FormDialog.Field>
          <FormDialog.Field name="userId" label="Owner Channel">
            <FormDialog.InputGroup.InfiniteCombobox
              placeholder="Select Channels"
              fetchItems={async ({ pageParam, search, limit = 10 }) => {
                const result = await trpcClient.user.getUserCombobox.query({
                  offset: pageParam + 1,
                  limit,
                  search,
                });

                return {
                  items: result,
                  nextOffset:
                    result.length === limit ? pageParam + 2 : undefined,
                };
              }}
            />
          </FormDialog.Field>
        </div>
        <FormDialog.Field
          name="contentTypeId"
          label="Content type"
          required={false}
        >
          <FormDialog.InputGroup.InfiniteCombobox
            placeholder="Select Content Type"
            fetchItems={async ({ pageParam, search, limit = 10 }) => {
              const result = await trpcClient.category.combobox.query({
                offset: pageParam,
                limit,
                search,
              });
              return {
                items: result,
                nextOffset: result.length === limit ? pageParam + 1 : undefined,
              };
            }}
          />
        </FormDialog.Field>
        <div className="grid gap-4 py-4 ">
          <FormDialog.Field name="description" label="Channel Description">
            <FormDialog.InputGroup.Textarea placeholder="Enter channel description..." />
          </FormDialog.Field>
          <div className="grid grid-cols-2 gap-4">
            <FormDialog.Field name="status" label="Initial Status">
              <FormDialog.InputGroup.Combobox options={statusOption} />
            </FormDialog.Field>
            <FormDialog.Field name="verify" label="Verification">
              <FormDialog.InputGroup.Combobox options={verifiedOption} />
            </FormDialog.Field>
          </div>
        </div>
        <Separator />
        <div>
          <div className="mb-2">
            <Label className=" font-bold">Advanced Settings</Label>
          </div>
          <FormDialog.Field name="keywords" label="Keywords">
            <FormDialog.InputGroup.HashtagInput />
          </FormDialog.Field>
          <div className="grid gap-2 mt-2">
            <FormDialog.Field name="country" label="Country" required={false}>
              <FormDialog.InputGroup.VirtualizerCombobox
                options={countriesOption}
                placeholder="Select your country"
              />
            </FormDialog.Field>
          </div>
        </div>
      </div>
    </FormDialog>
  );
}
