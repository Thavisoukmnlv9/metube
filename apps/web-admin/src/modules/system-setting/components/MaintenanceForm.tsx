import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  MaintenanceSettingsDto,
  type IGetSettingDto,
  type IMaintenanceSettingsDto,
} from "@metube/dto";
import { Button, confirm, Form, InputList, Label } from "@metube/ui";
import { useMutation } from "@tanstack/react-query";
import { AlertTriangleIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { maintenanceSetting } from "../constants";

export const MaintenanceForm = ({
  values,
  onSuccess,
}: {
  values: IMaintenanceSettingsDto;
  onSuccess?: () => void;
}) => {
  const form = useForm<IMaintenanceSettingsDto>({
    values,
    resolver: zodResolver(MaintenanceSettingsDto),
  });

  const onSubmit = async (values: IMaintenanceSettingsDto) => {
    try {
      await trpcClient.setting.saveSetting.mutate(values);

      toast.success("Maintenance settings updated successfully!");
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Maintenance Settings",
        description:
          "An error occurred while updating the maintenance settings. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  const validateIp = (val: string) => {
    const ipRegex =
      /^(25[0-5]|2[0-4][0-9]|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4][0-9]|1\d{2}|[1-9]?\d)){3}$/;
    return ipRegex.test(val) ? null : "Invalid IP address";
  };

  const [error, setError] = useState("");

  const resetMutation = useMutation({
    mutationFn: async (input: IGetSettingDto) => {
      try {
        await trpcClient.setting.resetSettings.mutate(input);

        toast.success("Maintenance settings have been reset to defaults!");

        onSuccess?.();
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Reset Maintenance Settings",
          description:
            "An error occurred while resetting the maintenance settings. Please try again.",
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
      id="maintenance"
      className="space-y-4"
    >
      <div className="flex items-center justify-between p-4 border rounded-lg bg-amber-50 dark:bg-amber-900/20">
        <div className="flex items-center space-x-3">
          <AlertTriangleIcon className="h-5 w-5 text-amber-500" />
          <div>
            <h4 className="font-medium">Maintenance Mode</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              When enabled, only administrators can access the site
            </p>
          </div>
        </div>
        <Form.Field name="values.enabled">
          <Form.InputGroup.Switch />
        </Form.Field>
      </div>

      <div className="space-y-4 p-4 border rounded-lg">
        <h4 className="font-medium">Maintenance Settings</h4>
        <Form.Field name="values.message" label="Maintenance Message">
          <Form.InputGroup.Textarea
            placeholder="Enter the message to display during maintenance..."
            className="min-h-[100px]"
          />
        </Form.Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Field name="values.schedule_start" label="Scheduled Start">
            <Form.InputGroup.DateTimePicker />
          </Form.Field>

          <Form.Field name="values.schedule_end" label="Scheduled End">
            <Form.InputGroup.DateTimePicker />
          </Form.Field>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="auto-maintenance">Auto Schedule</Label>
            <p className="text-sm text-gray-500">
              Automatically enter and exit maintenance mode based on schedule
            </p>
          </div>
          <Form.Field name="values.auto_schedule">
            <Form.InputGroup.Switch id="auto-maintenance" />
          </Form.Field>
        </div>
      </div>

      <div className="space-y-4 p-4 border rounded-lg">
        <div className="">
          <h4 className="font-medium">IP Whitelist</h4>
          <p className="text-sm text-gray-500">
            Allow these IPs to access the site during maintenance
          </p>
        </div>

        <Form.Field name="values.ip_whitelist">
          <InputList
            error={error}
            setError={setError}
            validate={validateIp}
            placeholder="Enter IP address (e.g. 192.168.1.1)"
            labelEmpty="No IP addresses in whitelist"
          />
        </Form.Field>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => resetMutation.mutate(maintenanceSetting)}
          loading={resetMutation.isPending}
          type="button"
        >
          Reset to Defaults
        </Button>
        <Button
          form="maintenance"
          type="submit"
          loading={form.formState.isSubmitting}
        >
          Save Changes
        </Button>
      </div>
    </Form>
  );
};
