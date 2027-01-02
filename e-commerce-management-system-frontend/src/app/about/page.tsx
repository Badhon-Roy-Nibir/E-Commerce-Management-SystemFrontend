
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link";
import {
  ShoppingBag,
  ShieldCheck,
  Truck,
  Headphones,
  Target,
  Users,
  Award,
} from "lucide-react";

const features = [
  {
    icon: ShoppingBag,
    title: "Quality Products",
    description:
      "Explore a wide range of products selected to provide quality and value.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description:
      "We prioritize a safe and reliable shopping experience for our customers.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "Our goal is to make ordering products simple and convenient.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "We value our customers and aim to provide helpful support whenever needed.",
  },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To make online shopping convenient by bringing products and customers together through a simple and reliable platform.",
  },
  {
    icon: Users,
    title: "Our Customers",
    description:
      "Our customers are at the center of everything we do. We aim to make every shopping experience smooth and enjoyable.",
  },
  {
    icon: Award,
    title: "Our Commitment",
    description:
      "We are committed to improving product selection, service quality, and the overall shopping experience.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gray-50 px-6 py-20">
          <div className="mx-auto max-w-7xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Get to Know Us
            </p>

            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
              About Our Store
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              Welcome to our online shopping platform. We bring together
              products from different categories to make your shopping
              experience easier, more convenient, and more enjoyable.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </div>
        </section>

        {/* About Content */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="Modern retail shopping store"
              className="h-[400px] w-full object-cover"
            />
          </div>

          <div>
            <p className="font-semibold uppercase tracking-wider text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900">
              Making Online Shopping Simple and Accessible
            </h2>

            <p className="mt-6 leading-7 text-gray-600">
              Our platform is designed to provide customers with a convenient
              way to discover, browse, and purchase products online. From
              exploring different categories to managing orders, we aim to
              make every step straightforward.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              We continuously work to improve our platform and provide a
              shopping experience built around convenience, reliability, and
              customer satisfaction.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="bg-gray-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="font-semibold uppercase tracking-wider text-blue-600">
                Why Choose Us
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900">
                A Better Shopping Experience
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                We focus on the things that matter most when shopping online.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Mission and Values */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-wider text-blue-600">
              What Drives Us
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Our Mission and Values
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-xl border border-gray-200 p-7 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-gray-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-blue-600 px-6 py-16 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-white">
              Ready to Start Shopping?
            </h2>

            <p className="mt-4 leading-7 text-blue-100">
              Discover our product collections and find something you love.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-block rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-gray-100"
            >
              Browse Products
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
