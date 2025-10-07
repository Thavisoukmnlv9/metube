import { z } from "zod";
import { idDto } from "../id/id.dto";

export const CreateRoleDto = z.object({
  name: z.string().min(1, "Role name is required"),
  description: z.string().nullable().optional(),
  permissions: z.array(z.string()),
  // .min(1, "At least one permission is required"),
});

export const UpdateRoleDto = CreateRoleDto.partial().extend(idDto.shape);

export const RoleDto = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, "Role name is required"),
  description: z.string().nullable().optional(),
  permissions: z.array(z.string()).optional(),
});

export type IRoleDto = z.infer<typeof RoleDto>;

export const ListRoleDto = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  permissions: z.array(z.string()).nullable().optional(),
  usedCount: z.number(),
});

export type IListRoleDto = z.infer<typeof ListRoleDto>;

export type ICreateRoleDto = z.infer<typeof CreateRoleDto>;
export type IUpdateRoleDto = z.infer<typeof UpdateRoleDto>;
