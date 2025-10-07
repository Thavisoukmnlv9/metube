import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  PerformanceSettingsDto,
  type IGetSettingDto,
  type IPerformanceSettingsDto,
} from "@metube/dto";
import { Button, confirm, Form, Label } from "@metube/ui";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { performanceSetting } from "../constants";

export const PerformanceForm = ({
  values,
  onSuccess,
}: {
  values: IPerformanceSettingsDto;
  onSuccess?: () => void;
}) => {
  const form = useForm<IPerformanceSettingsDto>({
    values,
    resolver: zodResolver(PerformanceSettingsDto),
  });

  const onSubmit = async (values: IPerformanceSettingsDto) => {
    try {
      await trpcClient.setting.saveSetting.mutate(values);

      toast.success("Performance settings updated successfully!");
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Performance Settings",
        description:
          "An error occurred while updating the Performance settings. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  const resetMutation = useMutation({
    mutationFn: async (input: IGetSettingDto) => {
      try {
        await trpcClient.setting.resetSettings.mutate(input);

        toast.success("Performance settings have been reset to defaults!");

        onSuccess?.();
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Reset Performance Settings",
          description:
            "An error occurred while resetting the Performance settings. Please try again.",
          CancelProps: { className: "hidden" },
        });
      }
    },
  });

  const clearCacheMutation = useMutation({
    mutationFn: async () => {
      try {
        await trpcClient.setting.clearCache.mutate();

        toast.success("All caches have been cleared!");
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Clear Caches",
          description:
            "An error occurred while clearing the caches. Please try again.",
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
      id="Performance"
      className="space-y-4"
    >
      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Caching</h4>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="page_caching" className="cursor-pointer">
              Page Caching
            </Label>
            <Form.Field name="values.page_caching">
              <Form.InputGroup.Switch id="page_caching" />
            </Form.Field>
          </div>

          <Form.Field
            name="values.cache_duration"
            label="Cache Duration (minutes)"
          >
            <Form.InputGroup.InputNumberField min={1} max={1440} />
          </Form.Field>

          <div className="flex items-center justify-between">
            <Label htmlFor="api_response_caching" className="cursor-pointer">
              API Response Caching
            </Label>
            <Form.Field name="values.api_response_caching">
              <Form.InputGroup.Switch id="api_response_caching" />
            </Form.Field>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="browser_caching" className="cursor-pointer">
              Browser Caching
            </Label>
            <Form.Field name="values.browser_caching">
              <Form.InputGroup.Switch id="browser_caching" />
            </Form.Field>
          </div>

          <Button
            variant="outline"
            size="sm"
            loading={clearCacheMutation.isPending}
            onClick={() => clearCacheMutation.mutate()}
            type="button"
          >
            Clear All Caches
          </Button>
        </div>
      </div>

      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Media Optimization</h4>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="image_optimization" className="cursor-pointer">
              Image Optimization
            </Label>
            <Form.Field name="values.image_optimization">
              <Form.InputGroup.Switch id="image_optimization" />
            </Form.Field>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="lazy_loading" className="cursor-pointer">
              Lazy Loading
            </Label>
            <Form.Field name="values.lazy_loading">
              <Form.InputGroup.Switch id="lazy_loading" />
            </Form.Field>
          </div>

          <Form.Field
            name="values.default_video_quality"
            label="Default Video Quality"
          >
            <Form.InputGroup.Select
              placeholder="Select video quality"
              options={[
                { label: "Auto (Adaptive)", value: "auto" },
                { label: "Low (240p)", value: "240p" },
                { label: "Medium (360p)", value: "360p" },
                { label: "High (720p)", value: "720p" },
                { label: "HD (1080p)", value: "1080p" },
              ]}
            />
          </Form.Field>

          <Form.Field
            name="values.max_upload_size"
            label="Max Upload Size (MB)"
          >
            <Form.InputGroup.InputNumberField min={5} max={10000} />
          </Form.Field>
        </div>
      </div>

      <div className="p-4 border rounded-lg space-y-4">
        <h4 className="font-medium">Database & API</h4>

        <div className="space-y-4">
          <Form.Field name="values.max_query_results" label="Max Query Results">
            <Form.InputGroup.InputNumberField min={10} max={1000} />
          </Form.Field>

          <Form.Field
            name="values.query_timeout"
            label="Query Timeout (seconds)"
          >
            <Form.InputGroup.InputNumberField min={10} max={1000} />
          </Form.Field>

          <div className="flex items-center justify-between">
            <Label htmlFor="query_logging" className="cursor-pointer">
              Query Logging
            </Label>
            <Form.Field name="values.query_logging">
              <Form.InputGroup.Switch id="query_logging" />
            </Form.Field>
          </div>

          <div className="flex items-center justify-between">
            <Label
              htmlFor="api_response_compression"
              className="cursor-pointer"
            >
              API Response Compression
            </Label>
            <Form.Field name="values.api_response_compression">
              <Form.InputGroup.Switch id="api_response_compression" />
            </Form.Field>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => resetMutation.mutate(performanceSetting)}
          loading={resetMutation.isPending}
          type="button"
        >
          Reset to Defaults
        </Button>
        <Button
          form="Performance"
          type="submit"
          loading={form.formState.isSubmitting}
        >
          Save Changes
        </Button>
      </div>
    </Form>
  );
};
