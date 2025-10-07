import { IPermissionKey } from "./permissions";

export function hasPermission(
  userPermissions: string[],
  required: IPermissionKey,
  role?: string
) {
  if (role === "admin") return true;

  return userPermissions.includes(required);
}
