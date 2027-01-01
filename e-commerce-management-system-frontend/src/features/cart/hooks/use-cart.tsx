"use client";

import { useMemo } from "react";
import { useCart as useGroupCart } from "@/context/CartContext";
import type { CartLine } from "../types/cart";

export function useCart() {
  const cart = useGroupCart();

  const items = useMemo<CartLine[]>(
    () => cart.cartItems.map((item) => ({
      id: item.id,
      productId: item.id,
      name: item.name,
      category: "Product",
      unitPrice: item.price,
      imageUrl: item.image,
      quantity: item.quantity,
    })),
    [cart.cartItems]
  );

  const addItem = (item: Omit<CartLine, "quantity">) => {
    cart.addToCart(
      {
        id: item.productId,
        name: item.name,
        price: item.unitPrice,
        image: item.imageUrl,
      },
      1
    );
  };

  return {
    items,
    count: cart.cartCount,
    subtotal: cart.subtotal,
    addItem,
    updateQuantity: cart.updateQuantity,
    removeItem: cart.removeFromCart,
    clear: () => cart.cartItems.forEach((item) => cart.removeFromCart(item.id)),
  };
}

export { CartProvider } from "@/context/CartContext";
