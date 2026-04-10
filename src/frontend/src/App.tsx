import { RouterProvider, createRouter } from "@tanstack/react-router";
import { createRootRoute, createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/LoadingSpinner";

// ─── Lazy page imports ────────────────────────────────────────────────────────
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Receiving = lazy(() => import("./pages/Receiving"));
const Movements = lazy(() => import("./pages/Movements"));
const Locations = lazy(() => import("./pages/Locations"));
const Materials = lazy(() => import("./pages/Materials"));

// ─── Route tree ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <ErrorBoundary>
      <Layout />
    </ErrorBoundary>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Dashboard />
    </Suspense>
  ),
});

const receivingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/receiving",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Receiving />
    </Suspense>
  ),
});

const movementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/movements",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Movements />
    </Suspense>
  ),
});

const locationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/locations",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Locations />
    </Suspense>
  ),
});

const materialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/materials",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Materials />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  receivingRoute,
  movementsRoute,
  locationsRoute,
  materialsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
