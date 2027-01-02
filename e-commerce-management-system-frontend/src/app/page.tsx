import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Headphones,
  Laptop,
  ShieldCheck,
  Truck,
  Watch,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeaturedProductsSection } from "@/features/products/components/featured-products-section";

// Keep the homepage cached, but refresh the product information every hour.
export const revalidate = 3600;

const PromoBanner = dynamic(
  () =>
    import("@/features/products/components/promo-banner").then(
      (module) => module.PromoBanner
    ),
  {
    loading: () => (
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="h-40 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    ),
  }
);

const categories = [
  {
    name: "Audio",
    description: "Headphones and speakers",
    icon: Headphones,
  },
  {
    name: "Wearables",
    description: "Smart watches and more",
    icon: Watch,
  },
  {
    name: "Computers",
    description: "Laptops and accessories",
    icon: Laptop,
  },
  {
    name: "Photography",
    description: "Cameras and equipment",
    icon: Camera,
  },
];

export default function HomePage() {
  return (
    <div className="font-[var(--font-inter)]">
      <SiteHeader />

      <main>
        {/* Main banner */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-extrabold tracking-[.18em] text-brand-600">
              NEW SEASON COLLECTION
            </p>

            <h1 className="mt-5 text-5xl font-black leading-[1.06] tracking-[-.055em] text-slate-950 sm:text-6xl">
              Discover products you&apos;ll{" "}
              <span className="text-brand-600">love.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Explore the latest tech, everyday essentials, and smart
              accessories — all in one place.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#products">
                <Button size="lg">
                  Explore products <ArrowRight size={17} />
                </Button>
              </Link>

              <Link href="/cart">
                <Button size="lg" variant="outline">
                  View my cart
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand-600" />
                Quality products
              </span>

              <span className="flex items-center gap-2">
                <Truck size={16} className="text-brand-600" />
                Free shipping over $75
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-blue-50">
              <Image
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=90"
                alt="A curated collection of modern electronics"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:left-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck />
              </span>

              <span>
                <strong className="block text-sm">Smart choices</strong>
                <small className="text-xs text-slate-500">
                  Everyday technology
                </small>
              </span>
            </div>
          </div>
        </section>

        {/* Shopping benefits */}
        <section className="border-y border-slate-100 bg-white">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Truck className="text-brand-600" />
              <span>
                <b className="block text-sm">Free shipping</b>
                <small className="text-xs text-slate-500">
                  On orders over $75
                </small>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-brand-600" />
              <span>
                <b className="block text-sm">Quality products</b>
                <small className="text-xs text-slate-500">
                  Carefully selected items
                </small>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand-600" />
              <span>
                <b className="block text-sm">Easy shopping</b>
                <small className="text-xs text-slate-500">
                  A simple shopping experience
                </small>
              </span>
            </div>
          </div>
        </section>

        {/* Product categories */}
        <section
          id="categories"
          className="mx-auto max-w-7xl scroll-mt-36 px-4 py-16 sm:px-6 lg:px-8"
        >
          <SectionHeading
            eyebrow="BROWSE COLLECTIONS"
            title="Shop by category"
          />

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <Link
                  key={category.name}
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-brand-200"
                >
                  <CategoryIcon className="mb-5 h-7 w-7 text-brand-600" />

                  <h3 className="font-bold">{category.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {category.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                    Browse <ArrowRight size={13} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured products */}
        <section
          id="products"
          className="mx-auto max-w-7xl scroll-mt-36 px-4 pb-16 sm:px-6 lg:px-8"
        >
          <div className="flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow="HANDPICKED FOR YOU"
              title="Featured products"
              description="Popular picks to get your shopping started."
            />

            <Link
              href="/products"
              className="mb-6 hidden items-center gap-2 text-sm font-bold text-brand-600 sm:flex"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-72 animate-pulse rounded-2xl bg-slate-200"
                  />
                ))}
              </div>
            }
          >
            <FeaturedProductsSection />
          </Suspense>
        </section>

        <PromoBanner />
      </main>

      <SiteFooter />
    </div>
  );
}
