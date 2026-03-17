import { createBrowserRouter } from "react-router";
import Home from "../Home";
import MainLayout from "../components/layouts/MainLayout";
import AllApps from "../components/pages/AllApps";
import AppDetails from "../components/pages/AppDetails";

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
            path: ":appId",
            // loader: () => {},
            Component: AppDetails
          }
        ]
      },
      {
        path: "/installs",
        Component: 'installs'
      }
    ]
  },
]);

export default router;