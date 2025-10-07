import { idDto, ListStaffRequestDto, StaffDto } from '@metube/dto';
import { publicProcedure, router } from '../../../config/trpc';
import { createStaff } from '../services/create';
import { listStaff } from '../services/list';
import { z } from 'zod';
import { updateStaff } from '../services/update';
import { deleteStaff } from '../services/delete';
import { detailStaff } from '../services/detail';

export const staffTrpc = router({
  list: publicProcedure
    .input(ListStaffRequestDto)
    .query(async ({ input }) => await listStaff(input)),
  create: publicProcedure
    .input(StaffDto.omit({ imageFile: true, confirmPassword: true }))
    .mutation(async ({ input }) => await createStaff(input)),
  update: publicProcedure
    .input(
      StaffDto.partial()
        .omit({ imageFile: true, confirmPassword: true })
        .extend({ id: z.string().uuid() }),
    )
    .mutation(async ({ input }) => await updateStaff(input)),
  delete: publicProcedure.input(idDto).mutation(async ({ input }) => await deleteStaff(input.id)),
  detail: publicProcedure.input(idDto).query(async ({ input }) => await detailStaff(input.id)),
});
