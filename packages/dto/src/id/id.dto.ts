import { z } from "zod";

export const idDto = z.object({
  id: z.string().min(1, "Role Id is required"),
});

export const idArrayDto = z.object({
  ids: z
    .array(
      z.string().uuid({
        message: "Each ID must be a valid UUID.",
      }),
      {
        required_error:
          "`ids` is required and must be an array of UUID strings.",
        invalid_type_error: "`ids` must be an array of UUID strings.",
      }
    )
    .min(1, "`ids` must contain at least one UUID."),
});
