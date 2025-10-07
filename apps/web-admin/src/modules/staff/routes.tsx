import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const staffManagementRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/staff",
  component: lazyRouteComponent(() => import("./pages/StaffManagement")),
});

export const staffRoute = createRoute({
  getParentRoute: () => staffManagementRoute,
  path: "/",
  component: lazyRouteComponent(() => import("./pages/Staff")),
});

export const roleRoute = createRoute({
  getParentRoute: () => staffManagementRoute,
  path: "/roles",
  component: lazyRouteComponent(() => import("./roles/pages/Roles")),
});

export default [staffManagementRoute.addChildren([staffRoute, roleRoute])];
