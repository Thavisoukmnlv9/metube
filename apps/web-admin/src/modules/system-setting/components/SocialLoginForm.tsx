import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  SocialLoginSettingsDto,
  type IGetSettingDto,
  type ISocialLoginSettingsDto,
} from "@metube/dto";
import { Button, confirm, Form, Label } from "@metube/ui";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { socialLoginSetting } from "../constants";

export const SocialLoginForm = ({
  values,
  onSuccess,
}: {
  values: ISocialLoginSettingsDto;
  onSuccess?: () => void;
}) => {
  const form = useForm<ISocialLoginSettingsDto>({
    values,
    resolver: zodResolver(SocialLoginSettingsDto),
  });

  const onSubmit = async (values: ISocialLoginSettingsDto) => {
    try {
      await trpcClient.setting.saveSetting.mutate(values);

      toast.success("SocialLogin settings updated successfully!");
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update SocialLogin Settings",
        description:
          "An error occurred while updating the SocialLogin settings. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  const resetMutation = useMutation({
    mutationFn: async (input: IGetSettingDto) => {
      try {
        await trpcClient.setting.resetSettings.mutate(input);

        toast.success("SocialLogin settings have been reset to defaults!");

        onSuccess?.();
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Reset SocialLogin Settings",
          description:
            "An error occurred while resetting the SocialLogin settings. Please try again.",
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
      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Google Authentication</h4>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg
              width="18"
              height="24"
              viewBox="0 0 256 262"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid"
            >
              <path
                d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
                fill="#4285F4"
              />
              <path
                d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
                fill="#34A853"
              />
              <path
                d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"
                fill="#FBBC05"
              />
              <path
                d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
                fill="#EB4335"
              />
            </svg>

            <Label htmlFor="enable_google_login" className="cursor-pointer">
              Enable Google Login
            </Label>
          </div>
          <Form.Field name="values.enable_google_login">
            <Form.InputGroup.Switch id="enable_google_login" />
          </Form.Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Field name="values.google_client_id" label="Client ID">
            <Form.InputGroup.Input placeholder="Enter Google Client ID" />
          </Form.Field>

          <Form.Field name="values.google_client_secret" label="Client Secret">
            <Form.InputGroup.PasswordField placeholder="Enter Google Client Secret" />
          </Form.Field>
        </div>

        <Form.Field name="values.google_redirect_uri" label="Redirect URI">
          <Form.InputGroup.Input placeholder="https://yourdomain.com/api/auth/callback/google" />
        </Form.Field>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => resetMutation.mutate(socialLoginSetting)}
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
