import { z } from 'zod';

import {
  channelAdminPaginationDto,
  channelDto,
  createChannelWithAccountDto,
  idDto,
} from '@metube/dto'; // Update with your account schema
import { createChannel } from '../service/create';
import { deleteChannel } from '../service/delete';
import { updateChannel } from '../service/update';
import { fetchAllChannels } from '../service/fetchAll';

import { publicProcedure, router } from '../../../config/trpc';

export const channelTrpc = router({
  create: publicProcedure
    .input(createChannelWithAccountDto) // Assuming this is your DTO for creating an account
    .mutation(async ({ input }) => {
      return await createChannel(input);
    }),

  fetchAll: publicProcedure.input(channelAdminPaginationDto).query(async ({ input }) => {
    return await fetchAllChannels({
      search: input.search,
      page: input.page,
      limit: input.limit,
      sortOrder: input.sortOrder,
      sortBy: input.sortBy,
      verify: input.verify,
      status: input.status,
      strike: input.strike,
      subscriber: input.subscriber,
      contentType: input.contentType,
      createdAt: input.createdAt,
    });
  }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string().uuid({ message: 'Invalid account ID' }),
        data: channelDto.partial(), // Assuming partial updates on account
      }),
    )
    .mutation(async ({ input }) => {
      return await updateChannel(input.id, input.data); // Replace with function for updating an account
    }),

  delete: publicProcedure.input(idDto).mutation(async ({ input }) => {
    return await deleteChannel(input.id); // Replace with function for deleting an account
  }),
});
