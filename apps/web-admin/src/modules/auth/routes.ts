import { authLayoutRoute } from "@/layouts/AuthLayout";
import { createRoute, lazyRouteComponent } from "@tanstack/react-router";

const loginRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/login",
  component: lazyRouteComponent(() => import("./pages/Login")),
});

const forgotPasswordRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/forgot-password",
  component: lazyRouteComponent(() => import("./pages/ForgotPassword")),
});

export const resetPasswordRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/reset-password",
  component: lazyRouteComponent(() => import("./pages/ResetPassword")),
});

export default [loginRoute, forgotPasswordRoute, resetPasswordRoute];
