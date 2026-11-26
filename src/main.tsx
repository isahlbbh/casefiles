import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import Home from "./pages/Home.tsx";
import Cases from "./pages/Cases.tsx";
import About from "./pages/About.tsx";
import CaseDetails from "./pages/CaseDetails.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "cases",
        element: <Cases />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "cases/:id",
        element: <CaseDetails />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
