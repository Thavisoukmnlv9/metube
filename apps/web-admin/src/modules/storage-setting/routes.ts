import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const systemStorageRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/settings/storage",
  component: lazyRouteComponent(() => import("./pages/StorageSetting")),
});

export default [systemStorageRoute];
