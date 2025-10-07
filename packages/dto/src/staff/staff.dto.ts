import { z } from "zod";
import { OrderDto, PaginateRequestDto, SearchDto } from "../base/request.dto";

export const ListStaffDto = z.object({
  id: z.string(),
  image: z.string().nullable(),
  name: z.string(),
  email: z.string(),
  roleId: z.string().nullable(),
  role: z.string().nullable(),
  lastActiveAt: z.string().nullable(),
  isActive: z.boolean(),
});

export type IListStaffDto = z.infer<typeof ListStaffDto>;

export const ListStaffRequestDto = PaginateRequestDto.extend(OrderDto.shape)
  .extend(SearchDto.shape)
  .extend({
    role: z.union([z.string(), z.literal("all")]),
    status: z.union([
      z.literal("active"),
      z.literal("inactive"),
      z.literal("all"),
    ]),
  });

export type IListStaffRequestDto = z.infer<typeof ListStaffRequestDto>;

export const StaffDto = z.object({
  imageUrl: z.string().nullable().optional(),
  imageFile: z
    .instanceof(File)
    .nullable()
    .optional()
    .refine((file) => (file ? file.size <= 5 * 1024 * 1024 : true), {
      message: "Image file size must be less than or equal to 5MB",
    })
    .refine(
      (file) =>
        file ? ["image/jpeg", "image/png"].includes(file.type || "") : true,
      {
        message: "Only JPEG and PNG image formats are allowed",
      }
    ),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  adminRoles: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  confirmPassword: z.string().min(8, "Please confirm your password"),
  isActive: z.boolean(),
});

export const CreateStaffDto = StaffDto.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

export type ICreateStaffDto = z.infer<typeof CreateStaffDto>;

export const UpdateStaffDto = StaffDto.partial()
  .omit({ password: true, confirmPassword: true })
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

export type IUpdateStaffDto = z.infer<typeof UpdateStaffDto>;
