import { z } from "zod";

export const SearchDto = z.object({
  search: z.string().optional().default(""),
});
export type ISearchDto = z.infer<typeof SearchDto>;

export const OrderDto = z.object({
  sortBy: z.string().optional().default("created_at"),
  sortOrder: z.enum(["asc", "desc"]).optional().default("desc"),
});
export type IOrderDto = z.infer<typeof OrderDto>;

export const PaginateRequestDto = SearchDto.merge(OrderDto).extend({
  page: z.number().optional().default(1),
  limit: z.number().optional().default(10),
});

export type IPaginateRequestDto = z.infer<typeof PaginateRequestDto>;

export const OffsetPaginateRequestDto = z.object({
  offset: z.number().optional(),
  limit: z.number().optional(),
});

export type IOffsetPaginateRequestDto = z.infer<
  typeof OffsetPaginateRequestDto
>;
