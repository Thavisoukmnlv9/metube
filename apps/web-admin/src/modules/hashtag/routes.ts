import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const hashtagRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/hashtags",
  component: lazyRouteComponent(() => import("./pages/CategoryPage")),
});

export default [hashtagRoute];
