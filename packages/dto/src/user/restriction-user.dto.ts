import { z } from "zod";

// Enums
export const restrictionType = z.enum([
  "comment",
  "channel_creation",
  "content_upload",
]);
const restrictionScope = z.enum(["all", "specific"]);
const restrictType = z.enum(["temporary", "permanent"]);

export const RestrictionDto = z
  .object({
    id: z.string().uuid().optional(),
    userId: z.string().uuid(),
    type: restrictionType,
    scope: restrictionScope,

    reason: z.string().min(1, "Please provide a reason"),
    notes: z.string().optional(),

    restrictType: restrictType,
    durationDays: z
      .enum(["1", "3", "7", "14", "30", "90"])
      .optional()
      .nullable(),

    expiresAt: z.date().optional(),

    notifyUser: z.boolean(),

    // สำหรับกรณี scope: "specific"
    channelIds: z.array(z.string().uuid()).optional(),
  })
  .superRefine((data, ctx) => {
    // ✅ ถ้าไม่ permanent ต้องมี durationDays หรือ expiresAt
    if (
      data.restrictType !== "permanent" &&
      !data.durationDays &&
      !data.expiresAt
    ) {
      ctx.addIssue({
        path: ["durationDays"],
        code: z.ZodIssueCode.custom,
        message: "Please specify the restriction duration or expiration date",
      });
    }

    // ✅ ถ้ามี expiresAt ต้องมากกว่าปัจจุบัน
    if (data.expiresAt && data.expiresAt <= new Date()) {
      ctx.addIssue({
        path: ["expiresAt"],
        code: z.ZodIssueCode.custom,
        message: "Expiration date must be in the future",
      });
    }

    // ✅ ถ้า scope = specific → ต้องมี channelIds อย่างน้อย 1 อัน
    if (
      data.scope === "specific" &&
      (!data.channelIds || data.channelIds.length === 0)
    ) {
      ctx.addIssue({
        path: ["channelIds"],
        code: z.ZodIssueCode.custom,
        message: "Please specify at least one channel to restrict",
      });
    }
  });

export type IRestrictionDto = z.infer<typeof RestrictionDto>;
