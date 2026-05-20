import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { PredictorTool } from "./pages/PredictorTool";

export const router = createBrowserRouter([
  { path: "/", Component: Home },
  { path: "/predictor", Component: PredictorTool },
]);
