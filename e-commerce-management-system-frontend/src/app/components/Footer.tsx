
import Link from "next/link";
import { Mail, MapPin, Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto bg-gray-950 text-gray-300">

      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white">
              Shop<span className="text-blue-500">Ease</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Your trusted destination for quality products,
              great deals and a better shopping experience.
            </p>

            <p className="mt-5 text-sm text-gray-500">
                Follow us for the latest updates.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/products" className="hover:text-white">Shop</Link></li>
              <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Customer Service
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/orders" className="hover:text-white">My Orders</Link></li>
              <li><Link href="/profile" className="hover:text-white">My Account</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Contact Information
            </h3>

            <ul className="space-y-4 text-sm">

              <li className="flex items-center gap-3">
                <Mail size={17} />
                support@shopease.com
              </li>

              <li className="flex items-center gap-3">
                <Phone size={17} />
                +880 1234-567890
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={17} />
                Dhaka, Bangladesh
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-800 pt-6">

          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">

            <p>
              © {new Date().getFullYear()} ShopEase. All rights reserved.
            </p>

            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>

              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}
