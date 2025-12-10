import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./config/routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HeroUIProvider } from "@heroui/system";
import { ToastProvider } from "@heroui/react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function App() {
  const router = createBrowserRouter(routes);

  return (
    <QueryClientProvider client={queryClient}>
      <HeroUIProvider>
        <RouterProvider router={router} />
        <ToastProvider
          placement="top-center"
          toastOffset={180}
          toastProps={{
            variant: "bordered",
            timeout: 1500,
            classNames: {
              closeButton: "opacity-100!",
              base: "min-w-fit! w-fit! mx-auto!",
              title: "text-black font-semibold",
              description: "text-black",
            },
          }}
        />
      </HeroUIProvider>
    </QueryClientProvider>
  );
}
