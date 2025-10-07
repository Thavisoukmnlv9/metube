import { publicProcedure, router } from '../../../config/trpc';
import {
  BanUserDto,
  RestrictionDto,
  idDto,
  ListUserRequestDto,
  UserDto,
  restrictionType,
  GetChannelCombobox,
  GetUserComboboxDto,
} from '@metube/dto';
import { listUsers } from '../service/list';
import { createUser } from '../service/create';
import { z } from 'zod';
import { getEditUser } from '../service/get-edit';
import { updateUser } from '../service/update';
import { userDetail } from '../service/detail';
import { banUser } from '../service/ban';
import { unbanUser } from '../service/unban';
import { listChannelsByUserId } from '../service/list-channels';
import { restrictUser } from '../service/restrict';
import { getRestrictionUser } from '../service/get-restrict';
import { getChannelsCombobox } from '../service/get-channel-combobox';
import { getUserCombobox } from '../service/get-user-combobox';

export const createUserSchema = UserDto.omit({
  imageFile: true,
  confirmPassword: true,
});

export const updateUserSchema = UserDto.partial()
  .omit({
    password: true,
    confirmPassword: true,
    imageFile: true,
  })
  .extend({
    id: z.string().uuid(),
    password: z.string().optional(),
  });

export const userTrpc = router({
  list: publicProcedure.input(ListUserRequestDto).query(({ input }) => listUsers(input)),
  create: publicProcedure
    .input(createUserSchema)
    .mutation(async ({ input }) => await createUser(input)),
  getEdit: publicProcedure.input(idDto).query(async ({ input }) => await getEditUser(input.id)),
  update: publicProcedure
    .input(updateUserSchema)
    .mutation(async ({ input }) => await updateUser(input)),
  detail: publicProcedure.input(idDto).query(async ({ input }) => await userDetail(input.id)),
  ban: publicProcedure.input(BanUserDto).mutation(async ({ input }) => await banUser(input)),
  unban: publicProcedure.input(idDto).mutation(async ({ input }) => await unbanUser(input.id)),
  listChannels: publicProcedure.input(idDto).query(({ input }) => listChannelsByUserId(input.id)),
  getRestrict: publicProcedure
    .input(
      idDto.extend({
        type: restrictionType,
      }),
    )
    .query(({ input }) => getRestrictionUser(input.id, input.type)),
  restrict: publicProcedure.input(RestrictionDto).mutation(({ input }) => restrictUser(input)),
  getChannelCombobox: publicProcedure
    .input(GetChannelCombobox)
    .query(({ input }) => getChannelsCombobox(input)),

  getUserCombobox: publicProcedure.input(GetUserComboboxDto).query(({ input }) => {
    return getUserCombobox(input);
  }),
});
