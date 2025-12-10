import useShop from "@/hooks/useShop";
import { ProductInterface } from "@/types/interfaces";
import { Button } from "@heroui/button";
import { Star } from "lucide-react";

interface ProductProps {
  product: ProductInterface;
}

export default function Product({ product }: ProductProps) {
  const { addItem } = useShop();
  return (
    <article className="flex flex-col p-4 gap-3 border border-default-50 shadow-sm rounded-2xl w-full h-full sm:flex-row">
      <img
        loading="lazy"
        src={product.image}
        alt={product.title}
        height={200}
        width={200}
        className="object-contain rounded-2xl min-h-60! min-w-60! max-h-60! max-w-60! m-auto sm:ml-0 sm:mr-0"
      />

      <div className="flex flex-col gap-2 w-full">
        <h2 className="text-xl font-semibold">{product.title}</h2>
        <div className="flex items-center gap-2">
          <span>Price: </span>
          <span className="font-bold">
            {product.price.toFixed(2).replace(".", ",")}$
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span>Rating: </span>
          <span className="flex items-center gap-1 font-bold">
            <span className="flex items-center gap-1">
              {product.rating.rate.toFixed(1).replace(".", ",")}/5{" "}
              <Star size={20} color="#c2a817" fill="#fff085" />
            </span>{" "}
            <span className="font-light">({product.rating.count})</span>
          </span>
        </div>
        <small className="text-xs">
          <span>Category: </span>
          <span className="font-bold">{product.category}</span>
        </small>
        <Button
          color="primary"
          radius="sm"
          className="mt-auto w-full max-w-3xs font-semibold"
          onPress={() => addItem(product, 1)}
        >
          Add to cart
        </Button>
      </div>
    </article>
  );
}
