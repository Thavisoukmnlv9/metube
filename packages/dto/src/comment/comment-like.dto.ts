import { z } from "zod";

export const createCommentLikeDto = z.object({
  commentId: z.string().uuid(),
  userId: z.string().uuid(),
  isLike: z.boolean(),
});

export const updateCommentLikeDto = z.object({
  isLike: z.boolean(),
});

export const commentLikeResponseDto = z.object({
  id: z.string().uuid(),
  commentId: z.string().uuid(),
  userId: z.string().uuid(),
  isLike: z.boolean(),
});

export type ICreateCommentLikeDto = z.infer<typeof createCommentLikeDto>;
export type IUpdateCommentLikeDto = z.infer<typeof updateCommentLikeDto>;
