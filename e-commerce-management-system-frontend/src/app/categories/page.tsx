
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import api from "@/lib/axios";

interface Category {
  categoryId: number;
  name: string;
  description?: string | null;
  isActive: boolean;
}

const categoryImages = [
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/product-catagory");

        // Supports both array and { data: [...] } responses
        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.data;

        if (!Array.isArray(data)) {
          throw new Error("Invalid category response from server.");
        }

        setCategories(data.filter((category: Category) => category.isActive));
      } catch (err: any) {
        console.error("Failed to fetch categories:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Failed to load categories."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900">
          Our Categories
        </h1>

        <p className="mt-2 text-gray-600">
          Explore our product categories and find what you need.
        </p>

        {loading && (
          <div className="py-16 text-center text-gray-500">
            Loading categories...
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && categories.length === 0 && (
          <div className="py-16 text-center text-gray-500">
            No categories available.
          </div>
        )}

        {!loading && !error && categories.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link
                key={category.categoryId}
                href={`/products?categoryId=${category.categoryId}`}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-56 overflow-hidden bg-gray-100">
                  <img
                    src={categoryImages[index % categoryImages.length]}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                    {category.name}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                    {category.description || "Explore our collection."}
                  </p>

                  <p className="mt-4 text-sm font-semibold text-blue-600">
                    Explore Collection →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
