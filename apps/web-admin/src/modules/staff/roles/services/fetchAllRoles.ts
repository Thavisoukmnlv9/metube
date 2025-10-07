import { trpcClient } from "@/libs/trpc-client";
import type { IListRoleDto } from "@metube/dto";

export async function fetchAllRoles() {
  const result = await trpcClient.role.list.query();

  return result as IListRoleDto[];
}
