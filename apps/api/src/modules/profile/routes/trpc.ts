import { publicProcedure, router } from '../../../config/trpc';
import { createProfileDto, idDto, updateProfileDto } from '@metube/dto';
import {
  createProfile,
  deleteProfile,
  getAllProfiles,
  getOneProfile,
  updateProfile,
} from '../service';

export const profileTrpc = router({
  create: publicProcedure
    .input(createProfileDto)
    .mutation(async ({ input, ctx }) => await createProfile(input)),
  update: publicProcedure.input(updateProfileDto).mutation(async ({ input, ctx }) => {
    const id = input.id;
    return await updateProfile(id, input);
  }),
  delete: publicProcedure.input(idDto).mutation(async ({ input, ctx }) => {
    const id = input.id;
    return await deleteProfile(id);
  }),
  getAll: publicProcedure.query(async ({}) => await getAllProfiles()),
  getOne: publicProcedure.input(idDto).query(async ({ input }) => await getOneProfile(input.id)),
});
