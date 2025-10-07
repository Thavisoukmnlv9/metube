import { z } from "zod";

export const SocialLoginSettingsDto = z.object({
  category: z.string(),
  values: z.object({
    enable_google_login: z.boolean(),
    google_client_id: z.string().min(1, "Client ID is required"),
    google_client_secret: z.string().min(1, "Client Secret is required"),
    google_redirect_uri: z.string().url("Invalid Redirect URI"),
  }),
});

export type ISocialLoginSettingsDto = z.infer<typeof SocialLoginSettingsDto>;
