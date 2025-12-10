import { CellContent } from "@/components/shopping-cart/cell-content";
import useShop from "@/hooks/useShop";
import { ShoppingCartItem } from "@/types/interfaces";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";

const tableColumns = [
  { key: "title", name: "Title" },
  { key: "count", name: "Count" },
  { key: "price", name: "Price" },
  { key: "delete", name: "Remove" },
];

export default function ShoppingCart() {
  const { cartItems } = useShop();

  return (
    <section className="flex flex-col gap-8">
      <h1 className="font-bold text-2xl">Shopping cart</h1>
      <Table>
        <TableHeader columns={tableColumns}>
          {(column) => (
            <TableColumn key={column.key}>{column.name}</TableColumn>
          )}
        </TableHeader>
        <TableBody
          emptyContent={cartItems.length === 0 && "Your cart is empty."}
          items={cartItems}
        >
          {(item) => (
            <TableRow key={item.id}>
              {(colKey) => (
                <TableCell>
                  <CellContent
                    colKey={colKey as keyof ShoppingCartItem}
                    item={item}
                  />
                </TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}
