import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ProductCard from "@/app/components/ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2500,
    originalPrice: 3200,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3500,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    price: 2800,
    originalPrice: 3500,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 4,
    name: "Backpack",
    price: 1800,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900">
          Our Products
        </h1>

        <p className="mt-2 text-gray-500">
          Explore our latest products and collections.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}