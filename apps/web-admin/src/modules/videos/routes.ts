import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const videoRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/videos",
  component: lazyRouteComponent(() => import("./pages/VideoPage")),
});

export default [videoRoute];
