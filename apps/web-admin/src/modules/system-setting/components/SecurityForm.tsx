import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  SecuritySettingsDto,
  type ISecuritySettingsDto,
  type IGetSettingDto,
} from "@metube/dto";
import { Button, confirm, Form, Label } from "@metube/ui";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { securitySetting } from "../constants";
import { ShieldIcon } from "lucide-react";

export const SecurityForm = ({
  values,
  onSuccess,
}: {
  values: ISecuritySettingsDto;
  onSuccess?: () => void;
}) => {
  const form = useForm<ISecuritySettingsDto>({
    values,
    resolver: zodResolver(SecuritySettingsDto),
  });

  const onSubmit = useCallback(async (formValues: ISecuritySettingsDto) => {
    try {
      await trpcClient.setting.saveSetting.mutate(formValues);
      toast.success("Security settings updated successfully!");
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Security Settings",
        description:
          "An error occurred while updating the Security settings. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  }, []);

  const resetMutation = useMutation({
    mutationFn: async (input: IGetSettingDto) => {
      try {
        await trpcClient.setting.resetSettings.mutate(input);

        toast.success("Security settings have been reset to defaults!");

        onSuccess?.();
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Reset Security Settings",
          description:
            "An error occurred while resetting the Security settings. Please try again.",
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
        <div className="flex items-center space-x-3">
          <ShieldIcon className="h-5 w-5 text-blue-500" />
          <h4 className="font-medium">Authentication Settings</h4>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="require_2fa" className="cursor-pointer">
              Require Two-Factor Authentication
            </Label>
            <Form.Field name="values.require_2fa">
              <Form.InputGroup.Switch id="require_2fa" />
            </Form.Field>
          </div>
        </div>

        <Form.Field name="values.password_policy" label="Password Policy">
          <Form.InputGroup.Select
            options={[
              {
                value: "basic",
                label: "Basic (8+ characters)",
              },
              {
                value: "medium",
                label: "Medium (8+ chars, mixed case)",
              },
              {
                value: "strong",
                label: "Strong (8+ chars, mixed case, numbers)",
              },
              {
                value: "very_strong",
                label: "Very Strong (12+ chars, mixed case, numbers, symbols)",
              },
            ]}
            placeholder="Select password policy"
          />
        </Form.Field>

        <Form.Field
          name="values.session_timeout"
          label="Session Timeout (minutes)"
        >
          <Form.InputGroup.InputNumberField
            min={0}
            max={1440}
            controls={false}
          />
        </Form.Field>

        <div className="flex items-center justify-between">
          <Label
            htmlFor="force_logout_on_password_change"
            className="cursor-pointer"
          >
            Force Logout on Password Change
          </Label>
          <Form.Field name="values.force_logout_on_password_change">
            <Form.InputGroup.Switch id="force_logout_on_password_change" />
          </Form.Field>
        </div>
      </div>

      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Rate Limiting</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Field
            name="values.max_login_attempts"
            label="Max Login Attempts"
          >
            <Form.InputGroup.InputNumberField
              min={0}
              max={20}
              controls={false}
            />
          </Form.Field>

          <Form.Field
            name="values.lockout_duration"
            label="Lockout Duration (minutes)"
          >
            <Form.InputGroup.InputNumberField
              min={0}
              max={1440}
              controls={false}
            />
          </Form.Field>

          <Form.Field
            name="values.api_rate_limit"
            label="API Rate Limit (requests/minute)"
          >
            <Form.InputGroup.InputNumberField
              min={0}
              max={1000}
              controls={false}
            />
          </Form.Field>

          <Form.Field
            name="values.upload_rate_limit"
            label="Upload Rate Limit (per day)"
          >
            <Form.InputGroup.InputNumberField
              min={0}
              max={1000}
              controls={false}
            />
          </Form.Field>
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => resetMutation.mutate(securitySetting)}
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
