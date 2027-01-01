
"use client";

import { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface ProductDetailsClientProps {
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
    stock: number;
  };
}

export default function ProductDetailsClient({
  product,
}: ProductDetailsClientProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const increaseQuantity = () => {
    setQuantity((previous) =>
      Math.min(previous + 1, product.stock)
    );
  };

  const decreaseQuantity = () => {
    setQuantity((previous) =>
      Math.max(previous - 1, 1)
    );
  };

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      quantity
    );

    alert(`${product.name} added to cart!`);
  };

  return (
    <div>
      <p className="mt-6 text-sm font-medium text-green-600">
        In Stock: {product.stock} items
      </p>

      <div className="mt-6">
        <p className="mb-3 font-semibold text-gray-900">
          Quantity
        </p>

        <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-300">
          <button
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
            className="p-3 hover:bg-gray-100 disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus size={18} />
          </button>

          <span className="min-w-12 text-center font-semibold">
            {quantity}
          </span>

          <button
            onClick={increaseQuantity}
            disabled={quantity >= product.stock}
            className="p-3 hover:bg-gray-100 disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={product.stock === 0}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400 md:w-fit"
      >
        <ShoppingCart size={20} />
        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
}
