import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { rootRoute } from "./routes/__root";
import { authLayoutRoute } from "./layouts/AuthLayout";
import { appLayoutRoute } from "./layouts/AppLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import authRoutes from "./modules/auth/routes";
import userRoutes from "./modules/user/routes";
import videoRoutes from "./modules/videos/routes";
import { Confirmer, ThemeProvider, Toaster } from "@metube/ui";
import categoryRoute from "./modules/category/routes";
import staffRoute from "./modules/staff/routes";
import channelRoute from "./modules/channel/routes";
import commentRoute from "./modules/comment/routes";
import hashtagRoute from "./modules/hashtag/routes";
import systemSettingRoute from "./modules/system-setting/routes";
import "./index.css";
import systemStorageRoute from "./modules/storage-setting/routes";

const queryClient = new QueryClient();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const routeTree = rootRoute.addChildren([
  authLayoutRoute.addChildren(authRoutes),
  appLayoutRoute.addChildren([
    ...userRoutes,
    ...categoryRoute,
    ...staffRoute,
    ...videoRoutes,
    ...channelRoute,
    ...commentRoute,
    ...hashtagRoute,
    ...systemSettingRoute,
    ...systemStorageRoute,
  ]),
]);

export const router = createRouter({ routeTree });

const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <Toaster />
          <Confirmer />
        </QueryClientProvider>
      </ThemeProvider>
    </StrictMode>
  );
}
