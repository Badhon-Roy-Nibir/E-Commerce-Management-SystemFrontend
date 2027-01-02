
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Loader2,
} from "lucide-react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import { getMyProfile } from "@/services/authService";




interface CartItem {
  cartItemId: number;
  quantity: number;
  product: {
    productId: number;
    name: string;
    price: number | string;
    imageUrl?: string | null;
    stockQuantity: number;
  };
}


export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const router = useRouter();


  const fetchCart = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/cart-items/my-cart");

      const data = response.data;
      setCartItems(Array.isArray(data) ? data : data.data ?? []);
    } catch (err: any) {
      console.error("Fetch cart failed:", err.response?.data ?? err);

      setError(
        err.response?.data?.message || "Could not load your cart."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let cancelled = false;

  const initializeCart = async () => {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    // User is not logged in
    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      // Get the logged-in user's profile
      const user = await getMyProfile();

      if (cancelled) return;

      const role =
        typeof user.role === "string"
          ? user.role
          : user.role?.name || "";

      // Admin should not access the customer cart
      if (role.toLowerCase() === "admin") {
        router.replace("/admin");
        return;
      }

      // Customer: load cart
      await fetchCart();

    } catch (err) {
      if (cancelled) return;

      console.error("Cart initialization failed:", err);

      localStorage.removeItem("access_token");
      sessionStorage.removeItem("access_token");

      router.replace("/login");
    }
  };

  initializeCart();

  return () => {
    cancelled = true;
  };
}, [router]);

  const updateQuantity = async (
    cartItemId: number,
    quantity: number
  ) => {
    if (quantity < 1) return;

    try {
      await api.patch(`/cart-items/${cartItemId}`, { quantity });

      setCartItems((previous) =>
        previous.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity }
            : item
        )
      );

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err: any) {
      alert(
        err.response?.data?.message || "Could not update quantity."
      );
    }
  };

  const removeItem = async (cartItemId: number) => {
    try {
      await api.delete(`/cart-items/${cartItemId}`);

      setCartItems((previous) =>
        previous.filter((item) => item.cartItemId !== cartItemId)
      );

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err: any) {
      alert(
        err.response?.data?.message || "Could not remove product."
      );
    }
  };

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.product.price) * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900">
          Shopping Cart
        </h1>

        <p className="mt-2 text-gray-500">
          Review and manage your shopping items.
        </p>

        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="animate-spin text-blue-600" size={36} />
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-red-500">{error}</p>
            <button
              onClick={fetchCart}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <ShoppingBag size={64} className="text-gray-300" />

            <h2 className="mt-6 text-2xl font-semibold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't added any products yet.
            </p>

            <Link
              href="/products"
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex flex-col gap-5 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.product.imageUrl || "/placeholder.png"}
                    alt={item.product.name}
                    className="h-28 w-full rounded-lg object-cover sm:w-32"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {item.product.name}
                    </h3>

                    <p className="mt-2 font-bold text-blue-600">
                      ৳{Number(item.product.price).toLocaleString()}
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="rounded-md border p-2 hover:bg-gray-100 disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.product.stockQuantity}
                        className="rounded-md border p-2 hover:bg-gray-100 disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                    <p className="font-bold text-gray-900">
                      ৳{(
                        Number(item.product.price) * item.quantity
                      ).toLocaleString()}
                    </p>

                    <button
                      onClick={() => removeItem(item.cartItemId)}
                      className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>

              <div className="mt-4 flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="my-6 border-t border-gray-200" />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-blue-600">
                  ৳{subtotal.toLocaleString()}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-8 block w-full rounded-lg bg-blue-600 px-6 py-3 text-center font-semibold text-white hover:bg-blue-700"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/products"
                className="mt-4 block text-center text-sm text-gray-500 hover:text-blue-600"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
