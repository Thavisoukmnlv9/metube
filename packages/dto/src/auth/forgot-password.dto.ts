import { z } from "zod";

export const forgotPasswordDto = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
});

export type IForgotPasswordDto = z.infer<typeof forgotPasswordDto>;
