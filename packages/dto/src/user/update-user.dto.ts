import { z } from "zod";
import { UserDto } from "./user.dto";

export const UpdateUserDto = UserDto.omit({
  password: true,
  confirmPassword: true,
})
  .partial()
  .extend({
    id: z.string().uuid(),
    password: z.string().optional(),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.password || data.confirmPassword) {
        return data.password === data.confirmPassword;
      } else {
        return true;
      }
    },
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  )
  .refine(
    (data) => {
      if (data.password) return data.password.length >= 8;
      else return true;
    },
    {
      message: "Password must be at least 8 characters long",
      path: ["password"],
    }
  );

export type IUpdateUserDto = z.infer<typeof UpdateUserDto>;
