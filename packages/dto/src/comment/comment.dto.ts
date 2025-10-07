import { z } from "zod";
import { OrderDto, PaginateRequestDto, SearchDto } from "../base/request.dto";

//
// Enums
//
export const commentStatusEnum = z.enum([
  "PENDING",
  "APPROVED",
  "FLAGGED",
  "SPAM",
  "BANNED",
]);

//
// Utility
//
function detectSpam(content: string): boolean {
  const lower = content.toLowerCase();
  const linkPattern = /(http|www\.)/;
  const repeatedChar = /(.)\1{6,}/;
  const bannedWords = [
    "free money",
    "subscribe now",
    "click here",
    "sex",
    "xxx",
  ];

  return (
    linkPattern.test(lower) ||
    repeatedChar.test(lower) ||
    bannedWords.some((word) => lower.includes(word))
  );
}

//
// Validation Schemas
//
export const createCommentDto = z
  .object({
    content: z.string().min(1),
    userId: z.string().uuid(),
    videoId: z.string(),
    parentId: z.string().uuid().optional(),
  })
  .superRefine((data, ctx) => {
    if (detectSpam(data.content)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "The message may be spam.",
        path: ["content"],
      });
    }
  });

export const updateCommentDto = z.object({
  content: z.string().min(1).optional(),
  status: commentStatusEnum.optional(),
  reason: z.string().optional(),
  notes: z.string().optional(),
});

export const commentResponseDto = z.object({
  id: z.string().uuid(),
  content: z.string(),
  userId: z.string().uuid(),
  videoId: z.string(),
  parentId: z.string().uuid().nullable(),
  commentCount: z.number(),
  likeCount: z.number(),
  disLikeCount: z.number(),
  status: commentStatusEnum,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const ListCommentDto = z.object({
  id: z.string(),
  content: z.string(),
  image: z.string(),
  name: z.string(),
  flags: z.number(),
  thumbnailUrl: z.string(),
  title: z.string(),
  status: commentStatusEnum,
  createdAt: z.string().datetime(),
  likeCount: z.number(),
  commentCount: z.number(),
  email: z.string(),
});

export const ViewDetailCommentDto = z.object({
  id: z.string(),
  content: z.string(),
  status: z.string(),
  updatedAt: z.string().datetime(),
  createdAt: z.string().datetime(),

  userId: z.string(),
  userName: z.string(),
  userImage: z.string().url().nullable(),
  userEmail: z.string().email(),

  videoId: z.string(),
  videoTitle: z.string(),
  videoThumbnailUrl: z.string().url(),

  likeCount: z.number(),
  commentCount: z.number(),
  disLikeCount: z.number(),

  channelId: z.string(),
  channelImage: z.string().url().nullable(),
  channelName: z.string(),
});
export const commentPaginationDto = PaginateRequestDto.extend(
  OrderDto.shape
).extend(SearchDto.shape);

export const commentAdminPaginationDto = commentPaginationDto.extend({
  status: z
    .union([
      z.literal("PENDING"),
      z.literal("APPROVED"),
      z.literal("FLAGGED"),
      z.literal("SPAM"),
      z.literal("BANNED"),
    ])
    .optional(),
});
//
// Types
//
export type ICreateCommentDto = z.infer<typeof createCommentDto>;
export type IUpdateCommentDto = z.infer<typeof updateCommentDto>;
export type ICommentResponseDto = z.infer<typeof commentResponseDto>;
export type ICommentPaginationDto = z.infer<typeof commentPaginationDto>;
export type ICommentAdminPaginationDto = z.infer<
  typeof commentAdminPaginationDto
>;
export type IListCommentDto = z.infer<typeof ListCommentDto>;
export type ICommentStatus = z.infer<typeof commentStatusEnum>;
export type IViewDetailCommentDto = z.infer<typeof ViewDetailCommentDto>;
