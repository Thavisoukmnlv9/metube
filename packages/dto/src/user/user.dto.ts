import { object, z } from "zod";

export const genderEnum = z.enum(["MALE", "FEMALE", "OTHER"]);

export const UserDto = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "Username must contain only letters, numbers, underscores, or hyphens, and no spaces"
    ),
  password: z.string().min(8, "Password must be at least 8 characters long"),
  confirmPassword: z.string().min(8, "Please confirm your password"),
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
  imageUrl: z.string().optional(),

  gender: z.union([z.literal("MALE"), z.literal("FEMALE"), z.literal("OTHER")]),
  dob: z.string(),
  country: z.string().max(30).optional(),
  bio: z.string().optional(),
  links: z.array(
    object({
      link: z.string(),
    })
  ),
});
