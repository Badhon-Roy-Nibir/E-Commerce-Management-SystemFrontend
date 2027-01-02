"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, ShoppingCart } from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { CartItem } from "@/features/cart/components/cart-item";
import { OrderSummary } from "@/features/cart/components/order-summary";
import { useCart } from "@/features/cart/hooks/use-cart";

export default function CartPage() {
  const { items } = useCart();

  const totalItems = items.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <>
      <SiteHeader />

      <main className="mx-auto min-h-[65vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="font-semibold text-brand-600">
            Home
          </Link>
          <ChevronRight size={15} />
          <span>My Cart</span>
        </div>

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-4xl font-black tracking-tight">
            Shopping Cart
          </h1>
          <p className="mt-2 text-slate-500">
            {totalItems} items in your cart
          </p>
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingCart size={30} />}
            title="Your cart is empty"
            description="Items you add while shopping will appear here. Explore our products and add something you love."
            action={
              <Link href="/#products">
                <Button>
                  Continue shopping <ArrowLeft size={16} />
                </Button>
              </Link>
            }
          />
        ) : (
          <>
            {/* Cart progress */}
            <div className="mb-7 flex items-center gap-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold">
              <span className="rounded-full bg-brand-100 px-3 py-1 text-brand-700">
                1&nbsp; Cart
              </span>
              <ChevronRight size={16} className="text-slate-400" />
              <span className="text-slate-500">2&nbsp; Checkout</span>
              <ChevronRight size={16} className="text-slate-400" />
              <span className="text-slate-500">3&nbsp; Payment</span>
              <ChevronRight size={16} className="text-slate-400" />
              <span className="text-slate-500">4&nbsp; Confirmation</span>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
              {/* Items added to the cart */}
              <section className="space-y-4">
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-slate-700 hover:text-brand-600"
                >
                  <ArrowLeft size={16} />
                  Continue shopping
                </Link>
              </section>

              {/* Order total */}
              <div className="lg:sticky lg:top-40">
                <OrderSummary />
              </div>
            </div>
          </>
        )}
      </main>

      <SiteFooter />
    </>
  );
}
