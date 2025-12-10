export interface MyLink {
  name: string;
  href: string;
}

export interface RatingInterface {
  count: number;
  rate: number;
}

export interface ProductInterface {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: RatingInterface;
}

export type SortOrder = "ascending" | "descending";

export interface ShoppingCartItem extends ProductInterface {
  count: number;
}
