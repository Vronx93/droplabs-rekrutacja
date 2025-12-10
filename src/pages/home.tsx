import Product from "@/components/products/product";
import useAllProducts from "@/hooks/useAllProducts";
import getRandomProduct from "@/utils/getRandomProducts";
import { Spinner } from "@heroui/spinner";

export default function Home() {
  const { allProducts, isLoading, success } = useAllProducts();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Spinner size="lg" label="Loading product..." />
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

  if (allProducts!.length === 0) {
    return (
      <div className="text-center p-6 m-auto">
        <h1 className="text-2xl font-bold">
          Ooops.. Our store is empty. Try again later.
        </h1>
      </div>
    );
  }

  const randomProduct = getRandomProduct(allProducts!);

  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold">Today bestseller!</h1>
      <Product product={randomProduct!} />
    </section>
  );
}
