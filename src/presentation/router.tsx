import { AppShell } from "@/presentation/components/AppShell";
import { HomePage } from "@/presentation/pages/HomePage";
import { MealDetailPage } from "@/presentation/pages/MealDetailPage";
import { SavedPage } from "@/presentation/pages/SavedPage";
import {
  Outlet,
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const savedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/saved",
  component: SavedPage,
});

const detailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/meal/$mealId",
  component: MealDetailPage,
});

const routeTree = rootRoute.addChildren([homeRoute, savedRoute, detailRoute]);

export const router = createRouter({
  routeTree,
  history: createHashHistory(),
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
