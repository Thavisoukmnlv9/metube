import { initTRPC } from '@trpc/server';
import { UserWithRole } from 'better-auth/plugins';

export type TRpcContext = {
  var: {
    user: UserWithRole;
  };
};

const t = initTRPC.context<TRpcContext>().create({});

export const publicProcedure = t.procedure;
export const router = t.router;
