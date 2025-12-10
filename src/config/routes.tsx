import { RouteObject } from "react-router-dom";
import RootLayout from "../components/core/root-layout";
import ErrorPage from "../pages/error-page";
import Home from "../pages/home";
import ProductsPage from "../pages/products";
import ShoppingCart from "@/pages/shopping-cart";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
      {
        path: "/shopping-cart",
        element: <ShoppingCart />,
      },
    ],
  },
];
