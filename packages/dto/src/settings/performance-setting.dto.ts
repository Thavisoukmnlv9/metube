import { z } from "zod";

export const PerformanceSettingsDto = z.object({
  category: z.string(),
  values: z.object({
    page_caching: z.boolean(),
    cache_duration: z.number().int().min(1).max(1440),

    api_response_caching: z.boolean(),
    browser_caching: z.boolean(),

    image_optimization: z.boolean(),
    lazy_loading: z.boolean(),
    default_video_quality: z.enum(["auto", "240p", "360p", "720p", "1080p"]),

    max_upload_size: z.number().int().min(1).max(10_000),

    max_query_results: z.number().int().min(1).max(10000),
    query_timeout: z.number().int().min(1).max(300),
    query_logging: z.boolean(),
    api_response_compression: z.boolean(),
  }),
});

export type IPerformanceSettingsDto = z.infer<typeof PerformanceSettingsDto>;
