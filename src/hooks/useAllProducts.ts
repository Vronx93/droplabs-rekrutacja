import { fetchAllProducts } from "@/api/products";
import { queryKeys } from "@/config/site";
import { useQuery } from "@tanstack/react-query";

export default function useAllProducts() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.allProducts,
    queryFn: fetchAllProducts,
  });

  return {
    isLoading,
    allProducts: data?.products,
    success: data?.success,
  };
}
