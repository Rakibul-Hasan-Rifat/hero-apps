import { createBrowserRouter } from "react-router";
import Home from "../components/pages/Home";
import MainLayout from "../components/layouts/MainLayout";
import AllApps from "../components/pages/AllApps";
import AppDetails from "../components/pages/AppDetails";
import InstalledApps from "../components/pages/InstalledApps";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "apps",
        children: [
          {
            index: true,
            Component: AllApps
          },
          {
            path: "/apps/:appId",
            loader: ({ params }) => fetch("/data.json").then(res => res.json()).then(res => res.find(app => app.id == params.appId)),
            Component: AppDetails
          }
        ]
      },
      {
        path: "/installs",
        Component: InstalledApps
      }
    ]
  },
]);

export default router;