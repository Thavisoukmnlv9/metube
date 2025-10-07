import { createAccountDto, idDto, updateIdAccountDto } from '@metube/dto';
import {
  createAccount,
  deleteAccount,
  getAllAccounts,
  getOneAccount,
  updateAccount,
} from '../service';
import { publicProcedure, router } from '../../../config/trpc';

export const accountTrpc = router({
  create: publicProcedure
    .input(createAccountDto)
    .mutation(async ({ input, ctx }) => await createAccount(input)),

  update: publicProcedure.input(updateIdAccountDto).mutation(async ({ input, ctx }) => {
    const id = input.id;
    return await updateAccount(id, input);
  }),

  delete: publicProcedure.input(idDto).mutation(async ({ input, ctx }) => {
    const id = input.id;
    return await deleteAccount(id);
  }),

  getAll: publicProcedure.query(async ({}) => await getAllAccounts()),

  getOne: publicProcedure.input(idDto).query(async ({ input }) => await getOneAccount(input.id)),
});
