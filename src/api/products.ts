import { API_ROUTE } from "@/config/site";
import { ProductInterface } from "@/types/interfaces";

interface FetchAllProductsDataInterface {
  success: boolean;
  products: ProductInterface[] | [];
}

export async function fetchAllProducts(): Promise<FetchAllProductsDataInterface> {
  try {
    const res = await fetch(`${API_ROUTE}/products`);

    if (!res.ok) {
      return { success: false, products: [] };
    }

    return { success: true, products: await res.json() };
  } catch (error) {
    console.error(error);
    return { success: false, products: [] };
  }
}
