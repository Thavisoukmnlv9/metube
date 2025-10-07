import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RestrictionDto,
  type IListUserDto,
  type IRestrictionDto,
} from "@metube/dto";
import { Button, confirm, DialogFooter, Form } from "@metube/ui";
import { CheckCircle } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface Props {
  onOpenChange: (open: boolean) => void;
  data: IRestrictionDto | null;
  onSuccess: () => void;
  currentRow: IListUserDto;
  type: "comment" | "channel_creation" | "content_upload";
}

const RESTRICTION_TYPE_OPTIONS = [
  { label: "Temporary Restriction", value: "temporary" },
  { label: "Permanent Restriction", value: "permanent" },
];

const DURATION_OPTIONS = [
  { label: "24 Hours", value: "1" },
  { label: "3 Days", value: "3" },
  { label: "7 Days", value: "7" },
  { label: "14 Days", value: "14" },
  { label: "30 Days", value: "30" },
  { label: "90 Days", value: "90" },
];

const REASON_OPTIONS_MAP: Record<
  Props["type"],
  { label: string; value: string }[]
> = {
  comment: [
    { label: "Inappropriate Comments", value: "inappropriate" },
    { label: "Spam Comments", value: "spam" },
    { label: "Harassment", value: "harassment" },
    { label: "Hate Speech", value: "hate" },
    { label: "Other", value: "other" },
  ],
  channel_creation: [
    { label: "Channel Guidelines Violation", value: "guidelines" },
    { label: "Creating Spam Channels", value: "spam" },
    { label: "Impersonation", value: "impersonation" },
    { label: "Copyright Issues", value: "copyright" },
    { label: "Other", value: "other" },
  ],
  content_upload: [
    { label: "Content Guidelines Violation", value: "guidelines" },
    { label: "Copyright Infringement", value: "copyright" },
    { label: "Inappropriate Content", value: "inappropriate" },
    { label: "Misinformation", value: "misinformation" },
    { label: "Other", value: "other" },
  ],
};

const getReasonOptions = (type: Props["type"]) =>
  REASON_OPTIONS_MAP[type] ?? REASON_OPTIONS_MAP["content_upload"];

export const RestrictUserForm = ({
  data,
  onOpenChange,
  onSuccess,
  currentRow,
  type,
}: Props) => {
  const form = useForm<IRestrictionDto>({
    defaultValues: data ?? {
      userId: currentRow.id,
      type,
      scope: "all",
      restrictType: "temporary",
      notifyUser: false,
      durationDays: null,
      channelIds: [],
    },
    resolver: zodResolver(RestrictionDto),
  });

  const {
    watch,
    setValue,
    formState: { isSubmitting },
  } = form;

  const restrictType = watch("restrictType");
  const durationDays = watch("durationDays");
  const scope = watch("scope");
  const channelIds = watch("channelIds");

  const reasonOptions = useMemo(() => getReasonOptions(type), [type]);

  useEffect(() => {
    if (restrictType === "permanent" && durationDays !== null) {
      setValue("durationDays", null);
    }

    if (scope !== "specific" && channelIds && channelIds.length > 0) {
      setValue("channelIds", []);
    }
  }, [restrictType, durationDays, setValue, scope, channelIds]);

  const handleSubmit = async (values: IRestrictionDto) => {
    try {
      await trpcClient.user.restrict.mutate(values);
      onSuccess();
      onOpenChange(false);

      toast.success("Restriction applied successfully.", {
        icon: <CheckCircle className="text-success size-4" />,
      });
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Apply Restriction",
        description:
          "An error occurred while applying the restriction. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  return (
    <>
      <Form
        id="restrict-user-form"
        formInstance={form}
        onSubmit={handleSubmit}
        showButton={false}
        className="space-y-4"
      >
        <Form.Field name="restrictType" label="Restriction Type">
          <Form.InputGroup.Radio
            className="flex-col"
            options={RESTRICTION_TYPE_OPTIONS}
          />
        </Form.Field>

        {restrictType === "temporary" && (
          <Form.Field name="durationDays" label="Restriction Duration">
            <Form.InputGroup.Select
              placeholder="Select duration"
              options={DURATION_OPTIONS}
            />
          </Form.Field>
        )}

        {type !== "channel_creation" && (
          <Form.Field name="scope" label="Restriction Scope">
            <Form.InputGroup.Radio
              className="flex-col"
              options={[
                {
                  label: `All ${type === "content_upload" ? "Channels" : "Videos"}`,
                  value: "all",
                },
                { label: "Specific Channels Only", value: "specific" },
              ]}
            />
          </Form.Field>
        )}

        {form.watch("scope") === "specific" && (
          <Form.Field name="channelIds" label="Channel">
            <Form.InputGroup.InfiniteComboboxField
              placeholder="Select Channels"
              fetchItems={async ({ pageParam, search, limit = 2 }) => {
                const result = await trpcClient.user.getChannelCombobox.query({
                  offset: pageParam * limit,
                  limit,
                  search,
                });

                return {
                  items: result,
                  nextOffset:
                    result.length === limit ? pageParam + 1 : undefined,
                };
              }}
            />
          </Form.Field>
        )}
        <Form.Field name="profileID" label="profileID">
          <Form.InputGroup.InfiniteComboboxField
            placeholder="Select profileID"
            fetchItems={async ({ pageParam, search, limit = 2 }) => {
              const result = await trpcClient.user.getChannelCombobox.query({
                offset: pageParam * limit,
                limit,
                search,
              });

              return {
                items: result,
                nextOffset:
                  result.length === limit ? pageParam + 1 : undefined,
              };
            }}
          />
        </Form.Field>
        <Form.Field name="reason" label="Reason for restriction">
          <Form.InputGroup.Select
            placeholder="Select reason"
            options={reasonOptions}
          />
        </Form.Field>

        <Form.Field name="notes" label="Additional notes">
          <Form.InputGroup.Textarea placeholder="Enter additional details about the restriction..." />
        </Form.Field>
      </Form>

      <DialogFooter className="gap-4">
        <Button variant="outline" onClick={() => onOpenChange(false)}>
          Cancel
        </Button>
        <Button form="restrict-user-form" type="submit" loading={isSubmitting}>
          Apply Restriction
        </Button>
      </DialogFooter>
    </>
  );
};
