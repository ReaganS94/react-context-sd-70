import { createBrowserRouter } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import Homepage from "./pages/Homepage";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Homepage />,
      },
    ],
  },
]);
