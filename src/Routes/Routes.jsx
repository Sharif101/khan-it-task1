import { createBrowserRouter } from "react-router-dom";
import Main from "@/Layout/Main";
import Home from "@/components/Home/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
]);

export default router;
