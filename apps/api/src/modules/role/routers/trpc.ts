import { CreateRoleDto, idDto, UpdateRoleDto } from '@metube/dto';
import { publicProcedure, router } from '../../../config/trpc';
import { createRole } from '../services/create';
import { listRoles } from '../services/list';
import { updateRole } from '../services/update';
import { deleteRole } from '../services/delete';
import { detailRole } from '../services/detail';

export const roleTrpc = router({
  list: publicProcedure.query(async () => await listRoles()),
  create: publicProcedure
    .input(CreateRoleDto)
    .mutation(async ({ input }) => await createRole(input)),
  update: publicProcedure
    .input(UpdateRoleDto)
    .mutation(async ({ input }) => await updateRole(input)),
  delete: publicProcedure.input(idDto).mutation(async ({ input }) => await deleteRole(input.id)),
  detail: publicProcedure.input(idDto).query(async ({ input }) => await detailRole(input.id)),
});
