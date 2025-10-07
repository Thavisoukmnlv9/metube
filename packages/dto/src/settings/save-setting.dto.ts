import { z } from "zod";

export const SaveSettingDto = z.object({
  category: z.string(),
  values: z.record(z.string(), z.any()),
});

export type ISaveSettingDto = z.infer<typeof SaveSettingDto>;
