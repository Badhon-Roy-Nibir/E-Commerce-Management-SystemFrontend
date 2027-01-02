
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = 2;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const keyword = searchTerm.trim();

    if (!keyword) return;

    router.push(`/products?search=${encodeURIComponent(keyword)}`);

    setSearchOpen(false);
    setSearchTerm("");
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Shop<span className="text-blue-600">Ease</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Products
          </Link>
          <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Categories
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            About
          </Link>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-5">

          {/* Search Button */}
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search products"
            className="text-gray-700 transition hover:text-blue-600"
          >
            {searchOpen ? <X size={21} /> : <Search size={21} />}
          </button>

          {/* Account */}
          <Link
            href="/login"
            aria-label="Account"
            className="hidden text-gray-700 transition hover:text-blue-600 sm:block"
          >
            <UserRound size={21} />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative text-gray-700 transition hover:text-blue-600"
          >
            <ShoppingCart size={21} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="text-gray-700 md:hidden"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Search Field */}
      {searchOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-3xl gap-3"
          >
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products by name..."
              autoFocus
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              disabled={!searchTerm.trim()}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Search size={17} />
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-gray-100 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Products
            </Link>
            <Link href="/categories" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700 hover:text-blue-600">
              Categories
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700 hover:text-blue-600">
              About
            </Link>
            <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700 hover:text-blue-600">
              My Account
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
