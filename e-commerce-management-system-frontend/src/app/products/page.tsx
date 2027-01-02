
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ProductCard from "@/app/components/ProductCard";
import api from "@/lib/axios";

interface Category {
  categoryId: number;
  name: string;
}

interface Product {
  productId: number;
  name: string;
  price: number | string;
  stockQuantity: number;
  imageUrl?: string | null;
  productCategory?: Category | null;
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("categoryId");

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const searchTerm = searchParams.get("search")?.trim() || "";

  
useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = searchTerm
        ? await api.get("/products/searchByName", {
            params: { name: searchTerm },
          })
        : await api.get("/products/all-product");

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.data;

      if (!Array.isArray(data)) {
        throw new Error("Invalid product response.");
      }

      setProducts(data);
    } catch (err: any) {
      console.error("Failed to fetch products:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [searchTerm]);


  const filteredProducts = categoryId
    ? products.filter(
        (product) =>
          product.productCategory?.categoryId === Number(categoryId)
      )
    : products;

  const selectedCategory = filteredProducts[0]?.productCategory?.name;

  const getImageUrl = (imageUrl?: string | null) => {
    if (!imageUrl) return "/placeholder.png";

    if (imageUrl.startsWith("http")) return imageUrl;

    const baseURL =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

    return `${baseURL.replace(/\/$/, "")}/${imageUrl.replace(/^\//, "")}`;
  };

  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900">
  {searchTerm
    ? `Search Results for "${searchTerm}"`
    : categoryId
      ? selectedCategory || "Category Products"
      : "Our Products"}
</h1>

        <p className="mt-2 text-gray-500">
          {categoryId
            ? "Explore products from this category."
            : "Explore our latest products and collections."}
        </p>

        {categoryId && (
          <a
            href="/products"
            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            ← View All Products
          </a>
        )}

        {loading ? (
          <p className="py-16 text-center text-gray-500">
            Loading products...
          </p>
        ) : error ? (
          <p className="py-16 text-center text-red-500">{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p className="py-16 text-center text-gray-500">
            No products found in this category.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.productId ?? `product-${index}`}
                id={product.productId}
                name={product.name}
                price={Number(product.price)}
                category={product.productCategory?.name || "Uncategorized"}
                image={getImageUrl(product.imageUrl)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
