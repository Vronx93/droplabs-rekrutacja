import useShop from "@/hooks/useShop";
import { ShoppingCartItem } from "@/types/interfaces";
import { Button } from "@heroui/button";
import { Minus, Plus, Trash } from "lucide-react";

interface CellProps {
  colKey: keyof ShoppingCartItem | "delete";
  item: ShoppingCartItem;
}

export function CellContent({ colKey, item }: CellProps) {
  const { addItem, subtractItem, removeItem } = useShop();

  switch (colKey) {
    case "price":
      return (
        <span className="font-medium text-sm">
          {(item.price * item.count).toFixed(2).replace(".", ",")}$
        </span>
      );
    case "count":
      return (
        <div className="flex items-center gap-2">
          <Button
            isIconOnly
            isDisabled={item.count < 2}
            onPress={() => subtractItem(item, 1)}
            variant="bordered"
            className="min-w-auto w-auto h-auto p-px"
          >
            <Minus size={16} />
          </Button>
          <span className="font-medium text-sm">{item.count}</span>
          <Button
            isIconOnly
            onPress={() => addItem(item, 1)}
            variant="bordered"
            className="min-w-auto w-auto h-auto p-px"
          >
            <Plus size={16} />
          </Button>
        </div>
      );
    case "title":
      return <span className="font-medium text-sm">{item.title}</span>;
    case "delete":
      return (
        <Button
          isIconOnly
          onPress={() => removeItem(item.id)}
          className="min-w-auto w-auto h-auto p-px bg-transparent"
        >
          <Trash size={16} color="red" />
        </Button>
      );
  }
}
