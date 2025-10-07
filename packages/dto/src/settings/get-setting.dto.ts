import { string, z } from "zod";

export const GetSettingDto = z.object({
  keys: z.array(string()),
  category: z.string(),
});

export type IGetSettingDto = z.infer<typeof GetSettingDto>;
