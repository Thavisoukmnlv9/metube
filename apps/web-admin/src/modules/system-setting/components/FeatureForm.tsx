import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FeatureSettingsDto,
  type IFeatureSettingsDto,
  type IGetSettingDto,
} from "@metube/dto";
import { Button, confirm, Form, Label } from "@metube/ui";
import {
  ClockIcon,
  MessageSquareIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  VideoIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { featureSetting } from "../constants";

export const FeatureForm = ({
  values,
  onSuccess,
}: {
  values: IFeatureSettingsDto;
  onSuccess?: () => void;
}) => {
  const form = useForm<IFeatureSettingsDto>({
    values,
    resolver: zodResolver(FeatureSettingsDto),
  });

  const onSubmit = useCallback(async (formValues: IFeatureSettingsDto) => {
    try {
      await trpcClient.setting.saveSetting.mutate(formValues);
      toast.success("Feature settings updated successfully!");
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Feature Settings",
        description:
          "An error occurred while updating the Feature settings. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  }, []);

  const resetMutation = useMutation({
    mutationFn: async (input: IGetSettingDto) => {
      try {
        await trpcClient.setting.resetSettings.mutate(input);

        toast.success("Feature settings have been reset to defaults!");

        onSuccess?.();
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Reset Feature Settings",
          description:
            "An error occurred while resetting the Feature settings. Please try again.",
          CancelProps: { className: "hidden" },
        });
      }
    },
  });

  return (
    <Form
      formInstance={form}
      onSubmit={onSubmit}
      showButton={false}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg space-y-4">
          <h4 className="font-medium">User Features</h4>
          <div className="space-y-4">
            {[
              {
                icon: <UserIcon className="h-4 w-4 text-gray-500" />,
                label: "User Registration",
                id: "user_registration",
                name: "values.user_registration",
              },
              {
                icon: <UsersIcon className="h-4 w-4 text-gray-500" />,
                label: "Channel Creation",
                id: "channel_creation",
                name: "values.channel_creation",
              },
              {
                icon: <MessageSquareIcon className="h-4 w-4 text-gray-500" />,
                label: "Comment System",
                id: "comment_system",
                name: "values.comment_system",
              },
            ].map(({ icon, label, id, name }) => (
              <div className="flex items-center justify-between" key={id}>
                <div className="flex items-center space-x-2">
                  {icon}
                  <Label htmlFor={id} className="cursor-pointer">
                    {label}
                  </Label>
                </div>
                <Form.Field name={name}>
                  <Form.InputGroup.Switch id={id} />
                </Form.Field>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border rounded-lg space-y-4">
          <h4 className="font-medium">Content Features</h4>

          <div className="space-y-4">
            {[
              {
                icon: <VideoIcon className="h-4 w-4 text-gray-500" />,
                label: " Video Uploads",
                id: "video_uploads",
                name: "values.video_uploads",
              },
              {
                icon: <ClockIcon className="h-4 w-4 text-gray-500" />,
                label: "Scheduled Publishing",
                id: "scheduled_publishing",
                name: "values.scheduled_publishing",
              },
              {
                icon: <SettingsIcon className="h-4 w-4 text-gray-500" />,
                label: "Advanced Analytics",
                id: "advanced_analytics",
                name: "values.advanced_analytics",
              },
            ].map(({ icon, label, id, name }) => (
              <div className="flex items-center justify-between" key={id}>
                <div className="flex items-center space-x-2">
                  {icon}
                  <Label htmlFor={id} className="cursor-pointer">
                    {label}
                  </Label>
                </div>
                <Form.Field name={name}>
                  <Form.InputGroup.Switch id={id} />
                </Form.Field>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Monetization Features</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Subscription System",
              id: "subscription_system",
              name: "values.subscription_system",
            },
            {
              label: "Pay-Per-View",
              id: "pay_per_view",
              name: "values.pay_per_view",
            },
            {
              label: "Advertising",
              id: "advertising",
              name: "values.advertising",
            },
            {
              label: "Creator Monetization",
              id: "creator_monetization",
              name: "values.creator_monetization",
            },
            {
              label: "Donation System",
              id: "donation_system",
              name: "values.donation_system",
            },
            {
              label: "Coupon System",
              id: "coupon_system",
              name: "values.coupon_system",
            },
          ].map(({ label, id, name }) => (
            <div className="flex items-center justify-between" key={id}>
              <Label htmlFor={id} className="cursor-pointer">
                {label}
              </Label>
              <Form.Field name={name}>
                <Form.InputGroup.Switch id={id} />
              </Form.Field>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Social Features</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Likes System",
              id: "likes_system",
              name: "values.likes_system",
            },
            {
              label: "Sharing System",
              id: "sharing_system",
              name: "values.sharing_system",
            },
            {
              label: "Notification System",
              id: "notification_system",
              name: "values.notification_system",
            },
            {
              label: "User Messaging",
              id: "user_messaging",
              name: "values.user_messaging",
            },
            {
              label: "Following System",
              id: "following_system",
              name: "values.following_system",
            },
            {
              label: "User Profiles",
              id: "user_profiles",
              name: "values.user_profiles",
            },
          ].map(({ label, id, name }) => (
            <div className="flex items-center justify-between" key={id}>
              <Label htmlFor={id} className="cursor-pointer">
                {label}
              </Label>
              <Form.Field name={name}>
                <Form.InputGroup.Switch id={id} />
              </Form.Field>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => resetMutation.mutate(featureSetting)}
          loading={resetMutation.isPending}
          type="button"
        >
          Reset to Defaults
        </Button>
        <Button type="submit" loading={form.formState.isSubmitting}>
          Save Changes
        </Button>
      </div>
    </Form>
  );
};
