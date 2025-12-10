import Product from "@/components/products/product";
import SortSelect from "@/components/products/sort-select";
import useAllProducts from "@/hooks/useAllProducts";
import useSort from "@/hooks/useSort";
import { ProductInterface, SortOrder } from "@/types/interfaces";
import { Button } from "@heroui/button";
import { Spinner } from "@heroui/spinner";
import { ArrowDownUp } from "lucide-react";
import { useState } from "react";

const productSortOptions = [
  { key: "default", name: "Default" },
  { key: "title", name: "Title" },
  { key: "price", name: "Price" },
];

export type ProductSortOptions = typeof productSortOptions;

export default function ProductsPage() {
  const { allProducts, isLoading, success } = useAllProducts();
  const [sortKey, setSortKey] = useState(productSortOptions[0].key);
  const [direction, setDirection] = useState<SortOrder>("ascending");
  const sortedItems = useSort<ProductInterface>(
    allProducts,
    sortKey as keyof ProductInterface,
    direction
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Spinner size="lg" label="Loading products..." />
      </div>
    );
  }

  if (!success) {
    return (
      <div className="p-6 m-auto text-center">
        <h1 className="text-2xl font-bold">
          Fetch data error. Try again please.
        </h1>
      </div>
    );
  }

  if (sortedItems!.length === 0) {
    return (
      <div className="text-center p-6 m-auto">
        <h1 className="text-2xl font-bold">
          Ooops.. Our store is empty. Try again later.
        </h1>
      </div>
    );
  }
  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <h1 className="font-bold text-2xl">Products</h1>
        <div className="flex items-center gap-1 w-full sm:justify-end">
          <SortSelect
            options={productSortOptions}
            selectedKey={sortKey}
            onKeyChange={setSortKey}
          />
          <Button
            isIconOnly
            size="lg"
            variant="bordered"
            onPress={() =>
              setDirection((prev) =>
                prev === "ascending" ? "descending" : "ascending"
              )
            }
          >
            <ArrowDownUp
              size={24}
              className={`${direction === "ascending" ? "rotate-0" : "rotate-180"} transition-[rotate] duration-300 ease-in-out`}
            />
          </Button>
        </div>
      </header>
      <ul className="grid gap-3 auto-rows-fr auto-cols-fr lg:grid-cols-2">
        {sortedItems!.map((product) => (
          <li key={product.id}>
            <Product product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
