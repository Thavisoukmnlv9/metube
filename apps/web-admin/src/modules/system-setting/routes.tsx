import { appLayoutRoute } from "@/layouts/AppLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

export const systemSettingRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/settings/system",
  component: lazyRouteComponent(() => import("./pages/SystemSetting")),
});

export default [systemSettingRoute];
