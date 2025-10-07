import { z } from "zod";

export const StorageSettingsDto = z.object({
  category: z.string(),
  values: z.object({
    provider: z.enum(["local", "s3", "ftp"]),

    local: z.object({
      storagePath: z.string(),
      publicAccess: z.boolean(),
    }),

    s3: z.object({
      accessKeyId: z.string(),
      secretAccessKey: z.string(),
      region: z.string(),
      bucket: z.string(),
      pathPrefix: z.string().optional(),
      publicAccess: z.boolean(),
    }),

    ftp: z.object({
      host: z.string(),
      port: z.number().min(1).max(65535),
      username: z.string(),
      password: z.string(),
      remotePath: z.string(),
      passiveMode: z.boolean(),
      useFtps: z.boolean().optional(),
    }),

    max_file_size_mb: z.number().min(1).max(10000),
    allowed_file_types: z.array(z.string().min(1)),
    optimize_images: z.boolean(),
    image_sizes: z.array(
      z.object({
        name: z.string(),
        width: z.number().min(1),
        height: z.number().min(1),
      })
    ),

    use_cdn: z.boolean(),
    cdn_url: z.string().optional(),
    cdn_api_key: z.string().optional(),
  }),
});

export type IStorageSettingsDto = z.infer<typeof StorageSettingsDto>;
