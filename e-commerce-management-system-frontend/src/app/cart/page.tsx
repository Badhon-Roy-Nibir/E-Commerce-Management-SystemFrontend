
"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
} from "lucide-react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useCart();

  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-7xl flex-1 px-6 py-12">

        <h1 className="text-3xl font-bold text-gray-900">
          Shopping Cart
        </h1>

        <p className="mt-2 text-gray-500">
          Review and manage your shopping items.
        </p>

        {cartItems.length === 0 ? (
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

            {/* Cart Items */}
            <div className="space-y-5 lg:col-span-2">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-full rounded-lg object-cover sm:w-32"
                  />

                  <div className="flex-1">

                    <h3 className="font-semibold text-gray-900">
                      {item.name}
                    </h3>

                    <p className="mt-2 font-bold text-blue-600">
                      ৳{item.price.toLocaleString()}
                    </p>

                    <div className="mt-4 flex items-center gap-3">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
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
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="rounded-md border p-2 hover:bg-gray-100"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                  </div>

                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">

                    <p className="font-bold text-gray-900">
                      ৳{(item.price * item.quantity).toLocaleString()}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* Order Summary */}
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
                className="mt-8 block w-full rounded-lg bg-blue-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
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
