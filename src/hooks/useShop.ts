import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { addToast } from "@heroui/toast";
import { ProductInterface, ShoppingCartItem } from "@/types/interfaces";

const useShop = create(
  persist<{
    cartItems: ShoppingCartItem[];
    getTotalPrice: () => number;
    getItemsCount: () => number;
    addItem: (item: ProductInterface, count: number) => void;
    subtractItem: (item: ProductInterface, count: number) => void;
    removeItem: (itemId: number) => void;
    reset: () => void;
  }>(
    (set, get) => ({
      cartItems: [],
      getTotalPrice: () =>
        get().cartItems.reduce(
          (total, item) => total + item.price * item.count,
          0
        ),
      getItemsCount: () =>
        get().cartItems.reduce((total, item) => total + item.count, 0),
      addItem: (item, count) => {
        set((state) => {
          const existingItem = state.cartItems.find(
            (cartItem) => cartItem.id === item.id
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((cartItem) =>
                cartItem.id === item.id
                  ? { ...cartItem, count: cartItem.count + count }
                  : cartItem
              ),
            };
          } else {
            return {
              cartItems: [...state.cartItems, { ...item, count }],
            };
          }
        });
        addToast({
          title: "Added to cart: ",
          description: `${item.title}`,
          color: "success",
          timeout: 1500,
          shouldShowTimeoutProgress: true,
        });
      },
      subtractItem: (item, count) => {
        set((state) => {
          const existingItem = state.cartItems.find(
            (cartItem) => cartItem.id === item.id
          );

          if (existingItem && existingItem.count > count) {
            addToast({
              title: "Reduced item count in cart: ",
              description: `${item.title}`,
              color: "success",
              timeout: 1500,
              shouldShowTimeoutProgress: true,
            });

            return {
              cartItems: state.cartItems.map((cartItem) =>
                cartItem.id === item.id
                  ? {
                      ...cartItem,
                      count: cartItem.count - count,
                    }
                  : cartItem
              ),
            };
          } else {
            return {
              cartItems: state.cartItems,
            };
          }
        });
      },
      removeItem: (itemId) => {
        addToast({
          title: "Removed from cart:",
          description: `${get().cartItems.find((item) => item.id === itemId)?.title}`,
          color: "success",
          timeout: 1500,
          shouldShowTimeoutProgress: true,
        });
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== itemId),
        }));
      },
      reset: () => set({ cartItems: [] }),
    }),
    {
      name: "shopping-cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useShop;
