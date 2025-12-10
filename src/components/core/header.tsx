import useShop from "@/hooks/useShop";
import { MyLink } from "@/types/interfaces";
import { Button } from "@heroui/button";
import { Navbar, NavbarContent, NavbarItem } from "@heroui/navbar";
import { Badge } from "@heroui/badge";
import { ShoppingBasket } from "lucide-react";
import { Link } from "react-router-dom";

const navItems: MyLink[] = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Products",
    href: "/products",
  },
];

export default function Header() {
  const { getItemsCount } = useShop();
  return (
    <Navbar className="shadow-xs">
      <NavbarContent>
        {navItems.map((item) => (
          <NavbarItem key={item.name}>
            <Link to={item.href}>{item.name}</Link>
          </NavbarItem>
        ))}
      </NavbarContent>
      <NavbarContent justify="end">
        <Badge
          color="danger"
          content={getItemsCount()}
          hidden={getItemsCount() === 0}
        >
          <Button
            as={Link}
            to="/shopping-cart"
            isIconOnly
            className="bg-transparent p-0 w-auto min-w-auto h-auto"
          >
            <ShoppingBasket color="blue" size={24} />
          </Button>
        </Badge>
      </NavbarContent>
    </Navbar>
  );
}
