import { z } from "zod";

export const createSubscriptionDto = z.object({
  accountId: z.string().min(1, "accountId is required"),
  channelId: z.string().uuid("channelId must be a valid UUID"),
  notify: z.boolean().optional().default(true),
});

export const updateSubscriptionDto = z.object({
  notify: z.boolean().optional(),
});

export type ICreateSubscriptionDto = z.infer<typeof createSubscriptionDto>;
export type IUpdateSubscriptionDto = z.infer<typeof updateSubscriptionDto>;
