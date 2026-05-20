import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { PredictorTool } from "./pages/PredictorTool";
import { Gallery } from "./pages/Gallery";
import { About } from "./pages/About";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/predictor",
    Component: PredictorTool,
  },
  {
    path: "/gallery",
    Component: Gallery,
  },
  {
    path: "/about",
    Component: About,
  },
]);
