
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";

interface Category {
  categoryId: number;
  name: string;
  description?: string;
  isActive: boolean;
}

const categoryImages = [
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
];

export default function CategorySection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/product-catagory");

        const categoryData = Array.isArray(response.data)
          ? response.data
          : response.data?.data;

        if (!Array.isArray(categoryData)) {
          throw new Error("Invalid category response.");
        }

        // Display only active categories.
        setCategories(
          categoryData.filter((category: Category) => category.isActive)
        );
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Unable to load categories. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Shop by Category
          </h2>
          <p className="mt-2 text-gray-500">
            Find products from your favorite categories.
          </p>
        </div>
      </div>

      {loading ? (
        <p className="py-10 text-center text-gray-500">
          Loading categories...
        </p>
      ) : error ? (
        <p className="py-10 text-center text-red-500">{error}</p>
      ) : categories.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          No categories available.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.categoryId}
              href={`/products?categoryId=${category.categoryId}`}
              className="group overflow-hidden rounded-xl border border-gray-200"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={categoryImages[index % categoryImages.length]}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  {category.name}
                </h3>

                <p className="mt-1 text-sm text-blue-600">
                  Explore Collection →
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
