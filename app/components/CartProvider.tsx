"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addToCart,
  changeCartItemQuantity,
  fetchCart,
  type CartListData,
} from "@/lib/cart";

type CartContextValue = {
  cart: CartListData;
  cartLoading: boolean;
  totalItems: number;
  updatingProductId: string | null;
  refreshCart: () => Promise<void>;
  addProductToCart: (productId: string) => Promise<void>;
  updateProductQuantity: (
    productId: string,
    currentQuantity: number,
    delta: 1 | -1
  ) => Promise<void>;
};

const emptyCart: CartListData = {
  items: [],
  totalItems: 0,
  summary: {
    items_total: 0,
    price_total: 0,
    discount: 0,
    grandTotal: 0,
  },
};

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartListData>(emptyCart);
  const [cartLoading, setCartLoading] = useState(true);
  const [updatingProductId, setUpdatingProductId] = useState<string | null>(
    null
  );

  const refreshCart = useCallback(async () => {
    const response = await fetchCart();

    if (response.success && response.data) {
      setCart(response.data);
    } else {
      setCart(emptyCart);
    }
  }, []);

  useEffect(() => {
    let active = true;

    refreshCart()
      .catch(() => {
        if (active) {
          setCart(emptyCart);
        }
      })
      .finally(() => {
        if (active) {
          setCartLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [refreshCart]);

  const addProductToCart = useCallback(
    async (productId: string) => {
      await addToCart(productId, "1");
      await refreshCart();
    },
    [refreshCart]
  );

  const updateProductQuantity = useCallback(
    async (productId: string, currentQuantity: number, delta: 1 | -1) => {
      setUpdatingProductId(productId);

      try {
        await changeCartItemQuantity(productId, currentQuantity, delta);
        await refreshCart();
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to update cart quantity";
        alert(message);
      } finally {
        setUpdatingProductId(null);
      }
    },
    [refreshCart]
  );

  const value = useMemo(
    () => ({
      cart,
      cartLoading,
      totalItems: cart.totalItems,
      updatingProductId,
      refreshCart,
      addProductToCart,
      updateProductQuantity,
    }),
    [
      cart,
      cartLoading,
      updatingProductId,
      refreshCart,
      addProductToCart,
      updateProductQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
