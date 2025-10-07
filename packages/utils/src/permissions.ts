export const permissions = [
  // {
  //   module: "Dashboard",
  //   actions: [
  //     { key: "dashboard.view", label: "View Dashboard" },
  //     { key: "dashboard.edit", label: "Edit Dashboard" },
  //   ],
  // },
  {
    module: "Subscription Packages Management",
    actions: [
      { key: "subscriptions.view", label: "View Subscription Packages" },
      { key: "subscriptions.edit", label: "Edit Subscription Packages" },
      { key: "subscriptions.delete", label: "Delete Subscription Packages" },
    ],
  },
  {
    module: "Domains Management",
    actions: [
      { key: "domains.view", label: "View Domains" },
      { key: "domains.edit", label: "Edit Domains" },
      { key: "domains.delete", label: "Delete Domains" },
    ],
  },
  {
    module: "Search Keywords Management",
    actions: [
      { key: "search.view", label: "View Search Keywords" },
      { key: "search.edit", label: "Edit Search Keywords" },
      { key: "search.delete", label: "Delete Search Keywords" },
    ],
  },
  {
    module: "User Management",
    actions: [
      { key: "users.view", label: "View Users" },
      { key: "users.edit", label: "Edit Users" },
      { key: "users.delete", label: "Delete Users" },
    ],
  },
  {
    module: "Content Management",
    actions: [
      { key: "content.view", label: "View Content" },
      { key: "content.edit", label: "Edit Content" },
      { key: "content.delete", label: "Delete Content" },
    ],
  },
  {
    module: "Settings",
    actions: [
      { key: "settings.view", label: "View Settings" },
      { key: "settings.edit", label: "Edit Settings" },
    ],
  },
  {
    module: "Staff Management",
    actions: [
      { key: "staff.view", label: "View Staff" },
      { key: "staff.edit", label: "Edit Staff" },
      { key: "staff.delete", label: "Delete Staff" },
    ],
  },
  {
    module: "Role Management",
    actions: [
      { key: "roles.view", label: "View Roles" },
      { key: "roles.edit", label: "Edit Roles" },
      { key: "roles.delete", label: "Delete Roles" },
    ],
  },
] as const;

export type IPermissionKey =
  (typeof permissions)[number]["actions"][number]["key"];

export const permissionKeys = permissions.flatMap((permission) =>
  permission.actions.map((action) => action.key)
);
