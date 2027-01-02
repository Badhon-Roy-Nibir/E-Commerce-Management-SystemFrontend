
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  stockQuantity?: number;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  category,
  image,
  stockQuantity,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gray-100">
        <img
          src={image || "/placeholder.png"}
          alt={name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {originalPrice && originalPrice > price && (
          <span className="absolute left-3 top-3 rounded-md bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            SALE
          </span>
        )}

        {stockQuantity === 0 && (
          <span className="absolute right-3 top-3 rounded-md bg-gray-800 px-3 py-1 text-xs font-semibold text-white">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500">{category}</p>

        <Link
          href={`/products/${id}`}
          className="mt-2 block font-semibold text-gray-900 hover:text-blue-600"
        >
          {name}
        </Link>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-blue-600">
            ৳{Number(price).toLocaleString("en-BD")}
          </span>

          {originalPrice && originalPrice > price && (
            <span className="text-sm text-gray-400 line-through">
              ৳{Number(originalPrice).toLocaleString("en-BD")}
            </span>
          )}
        </div>

        <AddToCartButton
          productId={id}
          disabled={stockQuantity === 0}
        />
      </div>
    </div>
  );
}
