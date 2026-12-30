import Link from "next/link";
import { User, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              My Profile
            </h1>
            <p className="mt-1.5 text-sm text-gray-500">
              Your customer dashboard preview.
            </p>
          </div>

          {/* Profile Preview Card */}
          <section className="mt-8 rounded-xl border border-gray-200 bg-white px-6 py-12 text-center sm:py-14">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <User size={21} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Preview your customer profile
            </h2>

            <p className="mt-1.5 text-sm text-gray-500">
              Try the sign-in flow to see a sample profile.
            </p>

            <Link
              href="/login"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Open sign-in
            </Link>
          </section>

          {/* Saved Addresses Card */}
          <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <MapPin size={19} />
                </div>

                <h2 className="text-lg font-bold text-gray-900">
                  Saved addresses
                </h2>
              </div>

              <Link
                href="/addresses"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
              >
                Manage addresses
              </Link>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Add, edit or remove delivery addresses for this visit.
            </p>
          </section>

          {/* Saved Products Section */}
          <section className="mt-8 pb-4">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Saved Products
            </h2>

            <p className="mt-1.5 text-sm text-gray-500">
              Select a heart on any product to see it here.
            </p>

            <Link
              href="/products"
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
            >
              Browse products
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
