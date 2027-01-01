
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductDetailsClient from "@/app/components/ProductDetailsClient";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2500,
    originalPrice: 3200,
    category: "Electronics",
    description:
      "Enjoy high-quality sound with these comfortable wireless headphones. Perfect for music, gaming and everyday use.",
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3500,
    category: "Electronics",
    description:
      "A stylish smartwatch with useful features for your everyday lifestyle.",
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    price: 2800,
    originalPrice: 3500,
    category: "Fashion",
    description:
      "Comfortable and stylish sneakers suitable for casual outings and daily activities.",
    stock: 30,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
  },
  {
    id: 4,
    name: "Backpack",
    price: 1800,
    category: "Accessories",
    description:
      "A practical backpack with a modern design for everyday travel and work.",
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
  },
];

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <Link
          href="/products"
          className="mt-5 text-blue-600 hover:underline"
        >
          Back to Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="grid gap-12 md:grid-cols-2">

          {/* Product Image */}
          <div className="overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="h-[450px] w-full object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              {product.category}
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Product Price */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-bold text-blue-600">
                ৳{product.price.toLocaleString()}
              </span>

              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ৳{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Product Description */}
            <p className="mt-6 leading-7 text-gray-600">
              {product.description}
            </p>

            {/* Interactive Product Details */}
            <ProductDetailsClient
              product={{
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                stock: product.stock,
              }}
            />

          </div>
        </div>
      </div>
    </main>
  );
}
