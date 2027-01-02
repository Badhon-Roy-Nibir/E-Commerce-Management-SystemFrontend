
"use client";

import { useState } from "react";
import { ShoppingCart, Plus, Minus, Loader2 } from "lucide-react";
import api from "@/lib/axios";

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
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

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

  const handleAddToCart = async () => {
    try {
      setLoading(true);
      setAdded(false);

      await api.post("/cart-items", {
        productId: product.id,
        quantity,
      });

      setAdded(true);

      // Notify Navbar that cart data has changed
      window.dispatchEvent(new Event("cartUpdated"));

      setTimeout(() => setAdded(false), 2000);
    } catch (error: any) {
      console.error(
        "Add to cart failed:",
        error.response?.data || error
      );

      if (error.response?.status === 401) {
        alert("Please log in to add products to your cart.");
      } else {
        alert(
          error.response?.data?.message ||
          "Failed to add product to cart."
        );
      }
    } finally {
      setLoading(false);
    }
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
            disabled={quantity <= 1 || loading}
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
            disabled={quantity >= product.stock || loading}
            className="p-3 hover:bg-gray-100 disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={product.stock === 0 || loading}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400 md:w-fit"
      >
        {loading ? (
          <Loader2 size={20} className="animate-spin" />
        ) : (
          <ShoppingCart size={20} />
        )}

        {product.stock === 0
          ? "Out of Stock"
          : loading
          ? "Adding..."
          : added
          ? "Added to Cart!"
          : "Add to Cart"}
      </button>
    </div>
  );
}
