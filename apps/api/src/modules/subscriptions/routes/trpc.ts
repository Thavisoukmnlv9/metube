import { createSubscriptionDto, idDto, updateSubscriptionDto } from '@metube/dto';
import {
  createSubscription,
  deleteSubscription,
  getAllSubscription,
  getSubscriptionByUser,
  updateSubscription,
} from '../service';
import { publicProcedure, router } from '../../../config/trpc';

export const subscriptionTrpc = router({
  create: publicProcedure.input(createSubscriptionDto).mutation(async ({ input, ctx }) => {
    return await createSubscription(input);
  }),

  update: publicProcedure
    .input(updateSubscriptionDto.extend(idDto.shape))
    .mutation(async ({ input, ctx }) => {
      const id = input.id;
      return await updateSubscription(id, input);
    }),

  delete: publicProcedure.input(idDto).mutation(async ({ input, ctx }) => {
    const id = input.id;
    return await deleteSubscription(id);
  }),

  getByUser: publicProcedure.input(idDto).query(async ({ input }) => {
    return await getSubscriptionByUser(input.id);
  }),

  getAll: publicProcedure.query(async ({}) => {
    return await getAllSubscription();
  }),
});
