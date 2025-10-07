import { z } from "zod";
import { UserDto } from "./user.dto";

export const CreateUserDto = UserDto.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"], // Point to confirmPassword for the error
  }
);

export type ICreateUserDto = z.infer<typeof CreateUserDto>;
