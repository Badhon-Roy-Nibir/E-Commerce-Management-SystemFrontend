import Link from "next/link";

const categories = [
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
  },
  {
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
  },
];

export default function CategorySection() {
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            href="/products"
            className="group overflow-hidden rounded-xl border border-gray-200"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={category.image}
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
    </section>
  );
}