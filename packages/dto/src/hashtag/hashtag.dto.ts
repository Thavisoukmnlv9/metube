import { z } from 'zod';
import { PaginateResponseDto } from '../base/response.dto';
import { OrderDto, PaginateRequestDto, SearchDto } from '../base/request.dto';

export const hashtagSchema = z.object({
  name: z.string()
    .min(1, { message: 'Name is required' })
    .max(100, { message: 'Name must not exceed 100 characters' }),
  manuallySetTrending: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(['ACTIVE', 'BANNED',]).optional(),
});
export const editHashtagSchema = hashtagSchema.extend({
  id: z.string().uuid(),
})

export const deleteHashtagSchema = z.object({
  id: z.string().uuid(),
  name: z.string()
    .min(1, { message: 'Name is required' })
    .max(100, { message: 'Name must not exceed 100 characters' }),
});

export const listHashtagRequestDto = PaginateRequestDto
  .extend(OrderDto.shape)
  .extend(SearchDto.shape)
  .extend({
    status: z.union([
      z.literal("ACTIVE"),
      z.literal("BANNED"),
      z.literal("ALL"),
    ]),
    isFeatured: z.union([z.literal("true"), z.literal("false"), z.literal("all")]),
    manuallySetTrending: z.union([z.literal("true"), z.literal("false"), z.literal("all")]),
  });


export const listHashtagDto = z.object({
  id: z.string(),
  name: z.string(),
  status: z.string(),
  isFeatured: z.number(),
  lastUsed: z.string(),
  countTotal: z.number(),
  count7Days: z.number(),
  count30Days: z.number(),
  growthRate7Days: z.string(),
  growthRate30Days: z.string(),
  trending7Days: z.string(),
  trending30Days: z.string(),
});

export const ListHashtagResponseDto = PaginateResponseDto.extend({
  data: z.array(listHashtagDto),
});

export type IListHashtagRequestDto = z.infer<typeof listHashtagRequestDto>;
export type IListHashtagDto = z.infer<typeof listHashtagDto>;
export type ICreateHashtagDto = z.infer<typeof hashtagSchema>;
export type IEditHashtagDto = z.infer<typeof editHashtagSchema>;
export type IDeleteHashtagDto = z.infer<typeof deleteHashtagSchema>;

