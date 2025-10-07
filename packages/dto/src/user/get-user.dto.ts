import { z } from "zod";
import {
  OffsetPaginateRequestDto,
  OrderDto,
  PaginateRequestDto,
  SearchDto,
} from "../base/request.dto";

export const ListUserRequestDto = PaginateRequestDto.extend(OrderDto.shape)
  .extend(SearchDto.shape)
  .extend({
    status: z.union([
      z.literal("active"),
      z.literal("banned"),
      z.literal("all"),
    ]),
  });

export type IListUserRequestDto = z.infer<typeof ListUserRequestDto>;

export const ListUserDto = z.object({
  id: z.string(),
  image: z.string().nullable(),
  name: z.string(),
  email: z.string(),
  status: z.union([z.literal("active"), z.literal("banned"), z.literal("all")]),
  channels: z.number(),
  videos: z.number(),
  subscribers: z.number(),
  joined: z.string(),
  lastActive: z.string().nullable(),
});

export type IListUserDto = z.infer<typeof ListUserDto>;

export const ListUserResponseDto = z.object({
  totalItems: z.number(),
  data: z.array(ListUserDto),
});

export type IListUserResponseDto = z.infer<typeof ListUserResponseDto>;

export type IGetEditUserResponse = {
  id: string;
  name: string;
  username: string | null;
  email: string;
  image: string | null;
  gender: "MALE" | "FEMALE" | "OTHER" | null;
  dob: string;
  country: string | null;
  bio: string | null;
  links: string[] | null;
};

export type IGetDetailUserResponse = {
  channelCount: number;
  videos: number;
  subscribers: number;
  channels: {
    id: string;
    image: string;
    name: string;
    subscribers: number;
    status: string;
  }[];
  id: string;
  name: string;
  email: string;
  image: string | null;
  status: "banned" | "active";
  joined: string;
  lastActive: string | null;
};

export const GetChannelCombobox = OffsetPaginateRequestDto.extend(
  SearchDto.shape
);

export type IGetChannelCombobox = z.infer<typeof GetChannelCombobox>;

export const GetUserComboboxDto = OffsetPaginateRequestDto.extend(
  SearchDto.shape
);
export type IGetUserComboboxDto = z.infer<typeof GetUserComboboxDto>;
