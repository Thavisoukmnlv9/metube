import { trpcClient } from "@/libs/trpc-client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  StorageSettingsDto,
  type IGetSettingDto,
  type IStorageSettingsDto,
} from "@metube/dto";
import { Button, confirm, Form, Label } from "@metube/ui";
import { useMutation } from "@tanstack/react-query";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { storageSetting } from "../constants";
import { PlusIcon, TrashIcon } from "lucide-react";

export const StorageForm = ({
  values,
  onSuccess,
}: {
  values: IStorageSettingsDto;
  onSuccess?: () => void;
}) => {
  const form = useForm<IStorageSettingsDto>({
    values,
    resolver: zodResolver(StorageSettingsDto),
  });

  console.log(form.watch());

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "values.image_sizes",
  });

  const onSubmit = async (values: IStorageSettingsDto) => {
    try {
      await trpcClient.setting.saveStorageSettings.mutate(values);

      toast.success("Storage settings updated successfully!");
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Storage Settings",
        description:
          "An error occurred while updating the Storage settings. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  const resetMutation = useMutation({
    mutationFn: async (input: IGetSettingDto) => {
      try {
        await trpcClient.setting.resetSettings.mutate(input);

        toast.success("Storage settings have been reset to defaults!");

        onSuccess?.();
      } catch {
        confirm({
          actionText: "Retry",
          title: "Failed to Reset Storage Settings",
          description:
            "An error occurred while resetting the Storage settings. Please try again.",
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
      className="space-y-6"
    >
      <div className="space-y-4">
        <Label className="block">Storage Provider</Label>

        <div className="border rounded-lg p-4 mb-4 space-y-4">
          <div className="flex items-center space-x-2">
            <Form.Field name="values.provider">
              <Form.InputGroup.RadioField
                radioValue="local"
                label="Local Storage"
              />
            </Form.Field>
          </div>

          <div className="pl-7 space-y-2">
            <p className="text-sm text-gray-500">
              Store files on the local server. Simple but limited by server disk
              space.
            </p>

            <Form.Field name="values.local.storagePath">
              <Form.InputGroup.Input label="Storage Path" />
            </Form.Field>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="publicAccess" className="text-sm">
                  Public Access
                </Label>
                <Form.Field name="values.local.publicAccess">
                  <Form.InputGroup.Switch id="publicAccess" />
                </Form.Field>
              </div>
              <p className="text-xs text-gray-500">
                Allow public access to stored files via direct URLs
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-4 mb-4 space-y-4">
          <Form.Field name="values.provider">
            <Form.InputGroup.RadioField radioValue="s3" label="Amazon S3" />
          </Form.Field>

          <div className="pl-7 space-y-4">
            <p>
              Store files on Amazon S3. Scalable and reliable cloud storage.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Field name="values.s3.accessKeyId">
                <Form.InputGroup.Input
                  label="Access Key ID"
                  placeholder="AKIAIOSFODNN7EXAMPLE"
                />
              </Form.Field>

              <Form.Field name="values.s3.secretAccessKey">
                <Form.InputGroup.PasswordField
                  label="Secret Access Key"
                  placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
                />
              </Form.Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Field name="values.s3.region" label="Region">
                <Form.InputGroup.Select
                  options={[
                    { value: "us-east-1", label: "US East (N. Virginia)" },
                    { value: "us-west-1", label: "US West (N. California)" },
                    { value: "eu-west-1", label: "EU (Ireland)" },
                    {
                      value: "ap-southeast-1",
                      label: "Asia Pacific (Singapore)",
                    },
                  ]}
                />
              </Form.Field>

              <Form.Field name="values.s3.bucket" label="Bucket Name">
                <Form.InputGroup.Input placeholder="my-app-bucket" />
              </Form.Field>
            </div>

            <Form.Field
              name="values.s3.pathPrefix"
              label="Path Prefix (optional)"
            >
              <Form.InputGroup.Input placeholder="uploads/" />
            </Form.Field>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="s3-publicAccess" className="text-sm">
                  Public Access
                </Label>
                <Form.Field name="values.s3.publicAccess">
                  <Form.InputGroup.Switch id="s3-publicAccess" />
                </Form.Field>
              </div>
              <p className="text-xs text-gray-500">
                Make uploaded files publicly accessible
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-lg p-4 mb-4 space-y-4">
          <Form.Field name="values.provider">
            <Form.InputGroup.RadioField radioValue="ftp" label="FTP Storage" />
          </Form.Field>

          <div className="pl-7 space-y-4">
            <p>
              Store files on an FTP server. Good for integration with existing
              systems.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Field name="values.ftp.host">
                <Form.InputGroup.Input
                  label="FTP Host"
                  placeholder="ftp.example.com"
                />
              </Form.Field>

              <Form.Field name="values.ftp.port" label="FTP Port">
                <Form.InputGroup.InputNumberField controls={false} />
              </Form.Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Field name="values.ftp.username">
                <Form.InputGroup.Input
                  label="Username"
                  placeholder="username"
                />
              </Form.Field>

              <Form.Field name="values.ftp.password">
                <Form.InputGroup.PasswordField
                  label="Password"
                  placeholder="password"
                />
              </Form.Field>
            </div>

            <Form.Field name="values.ftp.remotePath">
              <Form.InputGroup.Input
                label="Remote Path"
                placeholder="/public_html/uploads"
              />
            </Form.Field>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="ftp-passive" className="text-sm">
                  Passive Mode
                </Label>
                <Form.Field name="values.ftp.passiveMode">
                  <Form.InputGroup.Switch id="ftp-passive" />
                </Form.Field>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="ftp-ssl" className="text-sm">
                  Use FTPS (SSL)
                </Label>
                <Form.Field name="values.ftp.useFtps">
                  <Form.InputGroup.Switch id="ftp-ssl" />
                </Form.Field>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border rounded-xl p-6 space-y-4">
        <h4 className="font-medium">File Settings</h4>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Form.Field
              name="values.max_file_size_mb"
              label="Maximum File Size (MB)"
            >
              <Form.InputGroup.InputNumberField min={1} />
            </Form.Field>

            <Form.Field
              name="values.allowed_file_types"
              label="Allowed File Types"
            >
              <Form.InputGroup.InputListField placeholder="Comma-separated extensions" />
            </Form.Field>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="image-optimize">Optimize Images</Label>
              <Form.Field name="values.optimize_images">
                <Form.InputGroup.Switch id="image-optimize" />
              </Form.Field>
            </div>
            <p className="text-xs text-gray-500">
              Automatically resize and compress uploaded images to save space
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="image-sizes">Image Sizes</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1 text-xs"
                onClick={() => {
                  append({ name: "", width: 0, height: 0 });
                }}
              >
                <PlusIcon className="h-3.5 w-3.5" />
                Add Size
              </Button>
            </div>

            <div className="space-y-3">
              {fields.map((size, idx) => (
                <div key={size.id} className="rounded-lg border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <Form.Field name={`values.image_sizes.${idx}.name`}>
                      <Form.InputGroup.Input className="h-7 w-40 text-sm font-medium px-2 py-1" />
                    </Form.Field>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0"
                      onClick={() => {
                        remove(idx);
                      }}
                    >
                      <TrashIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Form.Field
                      name={`values.image_sizes.${idx}.width`}
                      label="Width (px)"
                    >
                      <Form.InputGroup.InputNumberField
                        controls={false}
                        min={1}
                      />
                    </Form.Field>

                    <Form.Field
                      name={`values.image_sizes.${idx}.height`}
                      label="Height (px)"
                    >
                      <Form.InputGroup.InputNumberField
                        controls={false}
                        min={1}
                      />
                    </Form.Field>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500">
              Define image sizes to generate for uploaded images. Each size will
              create a resized version of the original image.
            </p>
          </div>
        </div>
      </div>

      <div className="border rounded-xl p-6 space-y-4">
        <h4 className="font-medium">CDN Settings</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="use-cdn">Use CDN</Label>
            <Form.Field name="values.use_cdn">
              <Form.InputGroup.Switch id="use-cdn" />
            </Form.Field>
          </div>
        </div>

        <Form.Field
          name="values.cdn_url"
          description="Leave empty to use the default storage URL"
          label="CDN URL"
        >
          <Form.InputGroup.Input placeholder="https://cdn.example.com" />
        </Form.Field>

        <Form.Field name="values.cdn_api_key" label="CDN API Key (if required)">
          <Form.InputGroup.PasswordField placeholder="Your CDN API key" />
        </Form.Field>
      </div>

      <div className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => resetMutation.mutate(storageSetting)}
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
