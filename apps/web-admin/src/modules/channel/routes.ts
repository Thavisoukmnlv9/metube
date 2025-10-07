import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const channelRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/channels",
  component: lazyRouteComponent(() => import("./pages/Channel")),
});

export default [channelRoute];
