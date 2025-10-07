import { z } from "zod";
import {
  OffsetPaginateRequestDto,
  OrderDto,
  PaginateRequestDto,
  SearchDto,
} from "../base/request.dto";
import { PaginateResponseDto } from "../base/response.dto";

export const categorySchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(255, { message: "Name must not exceed 255 characters" }),
  slug: z
    .string()
    .min(1, { message: "Slug is required" })
    .max(255, { message: "Slug must not exceed 255 characters" }),
  emoji: z
    .string()
    .min(2, { message: "Emoji Icon is required. Please pick a valid emoji." }),
  isFeatured: z.boolean().optional(),
  description: z
    .string()
    .max(300, {
      message: "Category Description should be under 300 characters.",
    })
    .optional(),
  parentId: z.string().uuid().optional(),
});
export const editCategorySchema = categorySchema.extend({
  id: z.string().uuid(),
});

export const deleteCategorySchema = z
  .object({
    id: z.string().uuid(),
    name: z
      .string()
      .min(1, { message: "Name is required" })
      .max(100, { message: "Name must not exceed 100 characters" }),
    action: z.enum(["REASSIGN", "UNCATEGORIZED", "DELETE"], {
      required_error: "Action delete is required.",
    }),
    reassign: z.string().optional(),
  })

  .superRefine((data, ctx) => {
    if (data.action === "REASSIGN") {
      if (!data.reassign || data.reassign.trim().length < 2) {
        ctx.addIssue({
          path: ["reassign"],
          code: z.ZodIssueCode.custom,
          message:
            "Reassign is required and must be at least 2 characters when action is REASSIGN.",
        });
      }
    }
  });

const orderingEnum = z.enum([
  "name",
  "slug",
  "icon",
  "videoCount",
  "isFeatured",
  "createdAt",
  "updatedAt",
  "description",
  "emoji",
]);

export const getCategoriesInputSchema = z.object({
  search: z.string().optional(),
  page: z.number().min(1).optional().default(1),
  limit: z.number().min(1).max(100).optional().default(10),
  ordering: orderingEnum.optional().default("createdAt"),
  sortDirection: z.enum(["asc", "desc"]).optional().default("desc"),
});

export const ListCategoriesRequestDto = PaginateRequestDto.extend(
  OrderDto.shape
)
  .extend(SearchDto.shape)
  .extend({
    isFeatured: z.union([
      z.literal("true"),
      z.literal("false"),
      z.literal("all"),
    ]),
  });

export const ListCategoriesDto = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  videoCount: z.number(),
  isFeatured: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  description: z.string().nullable(),
  emoji: z.string().nullable(),
  no: z.number(),
  parent: z
    .object({
      id: z.string().uuid(),
      name: z.string(),
    })
    .nullable(),
});

export const ListCategoriesComboboxDto = z.object({
  label: z.string(),
  value: z.string().uuid(),
});

export const ListCategoriesResponseDto = PaginateResponseDto.extend({
  data: z.array(ListCategoriesDto),
});

export const GetCategoryCombobox = OffsetPaginateRequestDto.extend(
  SearchDto.shape
);

export type ICategoryDto = z.infer<typeof categorySchema>;
export type IListCategoriesDto = z.infer<typeof ListCategoriesDto>;
export type IListCategoriesComboboxDto = z.infer<
  typeof ListCategoriesComboboxDto
>;
export type IListCategoriesResponseDto = z.infer<
  typeof ListCategoriesResponseDto
>;
export type IListCategoriesRequestDto = z.infer<
  typeof ListCategoriesRequestDto
>;
export type IGetCategoriesInputSchemaDto = z.infer<
  typeof getCategoriesInputSchema
>;
export type IEditCategorySchemaDto = z.infer<typeof editCategorySchema>;
export type IDeleteCategorySchemaDto = z.infer<typeof deleteCategorySchema>;
export type IGetCategoryCombobox = z.infer<typeof GetCategoryCombobox>;
