import { z } from "zod";
import { idDto } from "../id/id.dto";

export const BanUserDto = z
  .object({
    rea: z.string(),
    note: z.string().optional(),
    duration: z.union([z.literal("permanent"), z.literal("temporary")]),
  })
  .extend(idDto.shape);

export type IBanUserDto = z.infer<typeof BanUserDto>;
