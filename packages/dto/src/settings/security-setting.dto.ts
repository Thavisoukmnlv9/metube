import { z } from "zod";

export const SecuritySettingsDto = z.object({
  category: z.string(),
  values: z.object({
    require_2fa: z.boolean(),

    password_policy: z.enum(["basic", "medium", "strong", "very_strong"]),

    session_timeout: z.number().int().min(5).max(1440),

    force_logout_on_password_change: z.boolean(),

    max_login_attempts: z.number().int().min(1).max(20),

    lockout_duration: z.number().int().min(1).max(1440),

    api_rate_limit: z.number().int().min(10).max(10000),

    upload_rate_limit: z.number().int().min(1).max(10000),
  }),
});

export type ISecuritySettingsDto = z.infer<typeof SecuritySettingsDto>;
