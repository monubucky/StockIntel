import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { AlertsPage } from "./pages/AlertsPage";
import { SearchPage } from "./pages/SearchPage";
import { StockPage } from "./pages/StockPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "dashboard",
        Component: DashboardPage,
      },
      {
        path: "alerts",
        Component: AlertsPage,
      },
      {
        path: "search",
        Component: SearchPage,
      },
      {
        path: "stock/:symbol",
        Component: StockPage,
      },
    ],
  },
]);
