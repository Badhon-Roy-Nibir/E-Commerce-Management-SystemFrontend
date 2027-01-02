
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
} from "lucide-react";

export default function Navbar() {
  // Temporary cart count
  const cartCount = 2;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Shop<span className="text-blue-600">Ease</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium hover:text-blue-600">
            Home
          </Link>

          <Link href="/products" className="text-sm font-medium hover:text-blue-600">
            Shop
          </Link>

          <Link href="/categories" className="text-sm font-medium hover:text-blue-600">
            Categories
          </Link>

          <Link href="/about" className="text-sm font-medium hover:text-blue-600">
            About
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-5">

          {/* Search */}
          <button
            aria-label="Search products"
            className="hidden sm:block hover:text-blue-600"
          >
            <Search size={21} />
          </button>

          {/* Account */}
          <Link
            href="/login"
            aria-label="Account"
            className="hidden sm:block hover:text-blue-600"
          >
            <UserRound size={21} />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative hover:text-blue-600"
          >
            <ShoppingCart size={22} />

            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
              {cartCount}
            </span>
          </Link>

          {/* Mobile Menu Icon */}
          <button
            aria-label="Open navigation menu"
            className="md:hidden"
          >
            <Menu size={23} />
          </button>

        </div>

      </nav>
    </header>
  );
}
