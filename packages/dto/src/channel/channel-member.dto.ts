import { z } from "zod";

export const ChannelMemberTypeEnum = z.enum(["OWNER", "EDITOR", "VIEWER"], {
  errorMap: () => ({ message: "Invalid type" }),
});

export const channelMemberDto = z.object({
  channelId: z.string().uuid({ message: "Invalid UUID format for channelId" }),
  userId: z.string().uuid({ message: "Invalid UUID format for userId" }),
  type: ChannelMemberTypeEnum,
  isClient: z.boolean().default(false),
});

export const createChannelMemberDto = channelMemberDto;

export const updateChannelMemberDto = createChannelMemberDto
  .omit({
    userId: true,
    channelId: true,
  })
  .partial();

export type ICreateChannelMemberDto = z.infer<typeof createChannelMemberDto>;
export type IUpdateChannelMemberDto = z.infer<typeof updateChannelMemberDto>;
