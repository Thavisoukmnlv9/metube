import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const userRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/users",
  component: lazyRouteComponent(() => import("./pages/User")),
});

export default [userRoute];
