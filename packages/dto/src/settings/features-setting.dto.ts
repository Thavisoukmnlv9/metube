import { z } from "zod";

export const FeatureSettingsDto = z.object({
  category: z.string(),
  values: z.object({
    user_registration: z.boolean(),
    channel_creation: z.boolean(),
    comment_system: z.boolean(),

    video_uploads: z.boolean(),
    scheduled_publishing: z.boolean(),
    advanced_analytics: z.boolean(),

    subscription_system: z.boolean(),
    pay_per_view: z.boolean(),
    advertising: z.boolean(),
    creator_monetization: z.boolean(),
    donation_system: z.boolean(),
    coupon_system: z.boolean(),

    likes_system: z.boolean(),
    sharing_system: z.boolean(),
    notification_system: z.boolean(),
    user_messaging: z.boolean(),
    following_system: z.boolean(),
    user_profiles: z.boolean(),
  }),
});

export type IFeatureSettingsDto = z.infer<typeof FeatureSettingsDto>;
