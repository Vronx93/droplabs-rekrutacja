import { ProductInterface } from "@/types/interfaces";

export default function getRandomProduct(products: ProductInterface[]) {
  if (!products || products.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * products.length);
  return products[randomIndex];
}
