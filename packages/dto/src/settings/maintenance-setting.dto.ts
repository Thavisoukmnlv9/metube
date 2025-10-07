import { z } from "zod";

export const MaintenanceSettingsDto = z.object({
  category: z.string(),
  values: z
    .object({
      enabled: z.boolean(),

      message: z
        .string()
        .min(10, "Message is too short")
        .max(1000, "Message is too long"),
      auto_schedule: z.boolean(),

      schedule_start: z.string(),
      schedule_end: z
        .string()
        .datetime({ message: "End time must be a valid ISO datetime string" }),

      ip_whitelist: z.array(
        z
          .string()
          .ip({ version: "v4", message: "Must be a valid IPv4 address" })
      ),
    })
    .refine(
      (data) => new Date(data.schedule_start) < new Date(data.schedule_end),
      {
        message: "Scheduled start must be before scheduled end",
        path: ["schedule_end"],
      }
    ),
});

export type IMaintenanceSettingsDto = z.infer<typeof MaintenanceSettingsDto>;
