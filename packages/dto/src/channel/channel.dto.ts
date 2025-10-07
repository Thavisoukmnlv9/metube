import { z } from "zod";
import { OrderDto, PaginateRequestDto, SearchDto } from "../base/request.dto";
export const ChannelVerifiedEnum = z.enum(["UNVERIFIED", "VERIFIED"]);
export const ChannelStatusEnum = z.enum(["ACTIVE", "BANNED"]);

export const channelDto = z.object({
  bannerImage: z
    .string()
    .max(200, { message: "Banner image URL must be 200 characters or fewer" })
    .optional(),
  channel: z
    .string()
    .max(255, { message: "Channel must be 255 characters or fewer" })
    .optional(),
  channelImage: z
    .string()
    .max(255, { message: "Channel image URL must be 255 characters or fewer" })
    .optional(),
  channelName: z
    .string({
      required_error: "Channel name is required",
    })
    .max(255, { message: "Channel name must be 255 characters or fewer" }),
  contentTypeId: z
    .string({
      required_error: "Category ID is required",
    })
    .uuid({ message: "Category ID must be a valid UUID" }),
  strike: z
    .number()
    .int({ message: "Strike must be an integer" })
    .min(0, { message: "Strike cannot be negative" })
    .optional(),
  subscriberCount: z
    .number()
    .int({ message: "Subscriber count must be an integer" })
    .min(0, { message: "Subscriber count cannot be negative" })
    .optional(),
  videoCount: z
    .number()
    .int({ message: "Video count must be an integer" })
    .min(0, { message: "Video count cannot be negative" })
    .optional(),
  description: z
    .string()
    .max(1000, { message: "Description must be 1000 characters or fewer" })
    .optional(),
  country: z
    .string({
      required_error: "Country is required",
      invalid_type_error: "Country must be a string",
    })
    .max(255, { message: "Country must be 255 characters or fewer" }),
  emailContactInfo: z
    .string()
    .max(255, {
      message: "Email Contact Info must be 255 characters or fewer",
    })
    .optional(),
  channelCode: z
    .string()
    .uuid({ message: "Channel code must be a valid UUID" })
    .optional(),
});

export const createChannelWithAccountDto = channelDto.extend({
  userId: z.string(),
  verified: ChannelVerifiedEnum.optional(),
  status: ChannelStatusEnum.optional(),
  keywords: z.string().array().optional(),
});

export const ListChannelDto = z.object({
  id: z.string(),
  channelName: z.string(),
  channelImage: z.string(),
  status: z.string(),
  strike: z.number(),
  contentTypeId: z.string(),
  contentTypeName: z.string(),
  ownerId: z.string(),
  ownerName: z.string(),
  owner: z.string(),
  verify: z.enum(["VERIFIED", "UNVERIFIED"]),
  subscriberCount: z.number(),
  videoCount: z.number(),
  createdAt: z.date(),
});

export const channelPaginationDto = PaginateRequestDto.extend(
  OrderDto.shape
).extend(SearchDto.shape);

export const channelAdminPaginationDto = channelPaginationDto.extend({
  status: z
    .array(
      z.union([
        z.literal("ACTIVE", {
          errorMap: () => ({
            message: "Status must be ACTIVE, SUSPENDED, or BANNED",
          }),
        }),
        z.literal("BANNED", {
          errorMap: () => ({
            message: "Status must be ACTIVE, SUSPENDED, or BANNED",
          }),
        }),
      ])
    )
    .optional()
    .refine((val) => !val || val.length > 0, {
      message: "Status array cannot be empty if provided",
    }),
  strike: z
    .object({
      from: z.number(),
      to: z.number(),
    })
    .optional(),
  subscriber: z.object({ from: z.number(), to: z.number() }).optional(),
  contentType: z.string().array().optional(),
  createdAt: z
    .object({
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    })
    .optional(),
  verify: z
    .boolean({
      required_error: "Verify field is required",
      invalid_type_error: "Verify must be a boolean",
    })
    .optional(),
});
export type IChannelDto = z.infer<typeof channelDto>;
export type ICreateChannelWithAccountDto = z.infer<
  typeof createChannelWithAccountDto
>;

export type IListChannelDto = z.infer<typeof ListChannelDto>;
export type IChannelPaginationDto = z.infer<typeof channelPaginationDto>;
export type IChannelAdminPaginationDto = z.infer<
  typeof channelAdminPaginationDto
>;
