import { createBrowserRouter } from "react-router";
import MainLayout from "@/components/layouts/MainLayout";
import HomePage from "@/pages/HomePage";
import ContactPage from "@/pages/ContactPage";
import ErrorPage from "@/pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    element: <MainLayout />,
    children: [
      { index: true, Component: HomePage },
      { path: "contact", Component: ContactPage },
    ],
  },
]);
