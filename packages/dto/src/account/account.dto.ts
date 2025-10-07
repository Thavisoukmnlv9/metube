import { z } from "zod";
import { idDto } from "../id/id.dto";

export const createAccountDto = z.object({
  username: z.string().optional(),
  userId: z.string().min(1),
  password: z.string().optional().nullable(),
});

export const updateAccountDto = createAccountDto.partial().omit({
  userId: true,
  password: true,
});

export const updateIdAccountDto = updateAccountDto.extend(idDto.shape);

export type ICreateAccountDto = z.infer<typeof createAccountDto>;
export type IUpdateAccountDto = z.infer<typeof updateAccountDto>;
export type IUpdateIDAccountDto = z.infer<typeof updateIdAccountDto>;
