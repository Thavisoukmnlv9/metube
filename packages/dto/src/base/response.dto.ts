import { z } from "zod";

export const ResponseDto = z.object({
  success: z.boolean(),
});

export type IResponse = z.infer<typeof ResponseDto>;

export const PaginateResponseDto = ResponseDto.extend({
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    totalPages: z.number(),
    totalItems: z.number(),
  }),
});

export type IPaginateResponseDto = z.infer<typeof PaginateResponseDto>;
