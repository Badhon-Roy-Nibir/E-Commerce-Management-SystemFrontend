
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "@/app/components/ProductCard";
import api from "@/lib/axios";

interface Category {
  name?: string;
  categoryName?: string;
}

interface Product {
  productId: number;
  name: string;
  price: number | string;
  stockQuantity: number;
  imageUrl?: string | null;
  productCategory?: Category | null;
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products/all-product");

        // Support both direct arrays and wrapped API responses.
        const productData = Array.isArray(response.data)
          ? response.data
          : response.data?.data;

        if (!Array.isArray(productData)) {
          throw new Error("Invalid product response from server.");
        }

        // Show up to 4 products on the homepage.
        setProducts(productData.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch featured products:", err);
        setError("Unable to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const getImageUrl = (imageUrl?: string | null) => {
    if (!imageUrl) return "/placeholder.png";

    if (imageUrl.startsWith("http")) return imageUrl;

    const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

    return `${baseURL.replace(/\/$/, "")}/${imageUrl.replace(/^\//, "")}`;
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Products
            </h2>
            <p className="mt-2 text-gray-500">
              Discover our popular products.
            </p>
          </div>

          <Link
            href="/products"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            View All Products →
          </Link>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading products...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-500">{error}</p>
        ) : products.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
  key={product.productId}
  id={product.productId}
  name={product.name}
  price={Number(product.price)}
  category={product.productCategory?.name || "Uncategorized"}
  image={getImageUrl(product.imageUrl)}
  stockQuantity={product.stockQuantity}
/>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
