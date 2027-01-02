
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  category,
  image,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {originalPrice && (
          <span className="absolute left-3 top-3 rounded-md bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            SALE
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4">
        <p className="text-xs text-gray-500">{category}</p>

        {/* Clickable Product Name */}
        <Link
          href={`/products/${id}`}
          className="mt-2 block font-semibold text-gray-900 hover:text-blue-600"
        >
          {name}
        </Link>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-blue-600">
            ৳{price.toLocaleString()}
          </span>

          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ৳{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
          <ShoppingCart size={17} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
