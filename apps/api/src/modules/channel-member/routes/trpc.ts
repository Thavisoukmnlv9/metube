import { publicProcedure, router } from '../../../config/trpc';
import { createChannelMemberDto, idDto, updateChannelMemberDto } from '@metube/dto';
import {
  createChannelMember,
  deleteChannel,
  getByChannelId,
  updateChannelMember,
} from '../service';

export const channelMemberTrpc = router({
  create: publicProcedure.input(createChannelMemberDto).mutation(async ({ input, ctx }) => {
    return await createChannelMember(input);
  }),

  update: publicProcedure
    .input(updateChannelMemberDto.extend(idDto.shape))
    .mutation(async ({ input, ctx }) => {
      const id = input.id;
      return await updateChannelMember(id, input);
    }),

  delete: publicProcedure.input(idDto).mutation(async ({ input, ctx }) => {
    const id = input.id;
    return await deleteChannel(id);
  }),

  getByChannelId: publicProcedure.input(idDto).query(async ({ input }) => {
    return await getByChannelId(input.id);
  }),
});
