import { rootRoute } from "@/routes/__root";
import { createRoute, Outlet } from "@tanstack/react-router";
import { SquarePlay } from "lucide-react";

export const authLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: function Index() {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <a
            href="#"
            className="flex items-center gap-2 self-center font-medium"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <SquarePlay className="size-4" />
            </div>
            Metube.
          </a>
          <Outlet />
        </div>
      </div>
    );
  },
});
