import { createBrowserRouter } from "react-router";
import MainLayout from "@/components/layouts/MainLayout";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ErrorPage from "@/pages/ErrorPage";
import BlogPage from "@/pages/BlogPage";
import BlogDetailPage from "@/pages/BlogDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <MainLayout />,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      {
        path: "blogs",
        children: [
          { index: true, Component: BlogPage },
          { path: ":blogId", Component: BlogDetailPage },
        ],
      },
    ],
  },
]);
