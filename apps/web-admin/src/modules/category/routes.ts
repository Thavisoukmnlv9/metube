import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const categoryRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/categories",
  component: lazyRouteComponent(() => import("./pages/CategoryPage")),
});

export default [categoryRoute];
