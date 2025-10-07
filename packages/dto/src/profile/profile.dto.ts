import { z } from "zod";
import { genderEnum } from "../../../../apps/api/src/modules/profile/entities";
import { idDto } from "../id/id.dto";

export const createProfileDto = z.object({
  displayName: z.string().optional(),
  gender: z.enum(genderEnum.enumValues).optional(),
  dob: z.string().min(1, "Date of birth is required"),
  country: z.string().max(30).optional(),
  bio: z.string().optional(),
  links: z.array(z.string()).optional(),
});

export const updateProfileDto = createProfileDto.partial().extend(idDto.shape);

export type ICreateProfileDto = z.infer<typeof createProfileDto>;
export type IUpdateProfileDto = z.infer<typeof updateProfileDto>;
