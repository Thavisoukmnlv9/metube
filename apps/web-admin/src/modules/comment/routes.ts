import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const commentRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/comments",
  component: lazyRouteComponent(() => import("./pages/Comment")),
});

export default [commentRoute];
