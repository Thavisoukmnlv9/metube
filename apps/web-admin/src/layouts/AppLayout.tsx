import { rootRoute } from "@/routes/__root";
import { cn, Loading, SidebarProvider, UnauthorizedError } from "@metube/ui";
import {
  createRoute,
  Outlet,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import { AppSidebar } from "./components/app-sidebar";
import { SiteHeader } from "./components/site-header";
import { authClient } from "@/libs/auth-client";
import { useAuthStore } from "@/modules/auth/stores/useAuthStore";
import { useEffect } from "react";

export const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: function Index() {
    const router = useRouter();
    const navigate = useNavigate();
    const { data, isPending } = authClient.useSession();
    const { setUser, user } = useAuthStore();

    useEffect(() => {
      if (data && !isPending) {
        setUser({ ...data.user, permissions: data.permissions });
      }
    }, [data, isPending, setUser]);

    if (!data && isPending) return <Loading />;

    if (!data && !isPending)
      return (
        <UnauthorizedError
          onBack={() => router.history.back()}
          onGoLogin={() => navigate({ to: "/login" })}
        />
      );

    return (
      <SidebarProvider>
        <AppSidebar />

        <div
          id="content"
          className={cn(
            "ml-auto w-full max-w-full border-1 m-2 shadow rounded-3xl bg-card",
            "peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]",
            "peer-data-[state=expanded]:w-[calc(100%-var(--sidebar-width))]",
            "sm:transition-[width] sm:duration-200 sm:ease-linear",
            "flex flex-col",
            "group-data-[scroll-locked=1]/body:h-full",
            "has-[main.fixed-main]:group-data-[scroll-locked=1]/body:h-svh"
          )}
        >
          <SiteHeader />
          {user && <Outlet />}
        </div>
      </SidebarProvider>
    );
  },
});
