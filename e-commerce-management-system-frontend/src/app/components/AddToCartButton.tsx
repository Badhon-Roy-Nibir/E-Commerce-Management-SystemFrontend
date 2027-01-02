
"use client";

import { useState } from "react";
import { ShoppingCart, Check, Loader2 } from "lucide-react";
import api from "@/lib/axios";

interface AddToCartButtonProps {
  productId: number;
  disabled?: boolean;
}

export default function AddToCartButton({
  productId,
  disabled = false,
}: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  const handleAddToCart = async () => {
    try {
      setLoading(true);
      setError("");
      setAdded(false);

      const response = await api.post("/cart-items", {
        productId,
        quantity: 1,
      });

      setAdded(true);

      // Notify other components that the cart changed.
      window.dispatchEvent(new Event("cartUpdated"));

      console.log("Added to cart:", response.data);

      setTimeout(() => setAdded(false), 2000);
    } catch (err: any) {
      console.error("Add to cart failed:", err);

      if (err.response?.status === 401) {
        setError("Please log in to add products.");
      } else {
        setError(
          err.response?.data?.message || "Could not add product to cart."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={loading || disabled}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <Loader2 size={17} className="animate-spin" />
        ) : added ? (
          <Check size={17} />
        ) : (
          <ShoppingCart size={17} />
        )}

        {loading
          ? "Adding..."
          : added
            ? "Added to Cart"
            : "Add to Cart"}
      </button>

      {error && (
        <p className="mt-2 text-center text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
