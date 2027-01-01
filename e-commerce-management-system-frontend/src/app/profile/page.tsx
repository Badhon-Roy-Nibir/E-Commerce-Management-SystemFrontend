
"use client";

import React from "react";
import Link from "next/link";

import {
  User,
  Mail,
  ShieldCheck,
  MapPin,
  Phone,
  Package,
  Home,
  ArrowLeft,
  CalendarDays,
  Edit,
} from "lucide-react";

export default function ProfilePage() {

  // Temporary customer data
  // Later, we will fetch this information from the NestJS API.

  const customer = {
    name: "John Doe",
    email: "john@example.com",
    role: "Customer",
    isActive: true,
    createdAt: "December 2026",
  };

  const address = {
    line1: "House 12, Road 5, Dhanmondi",
    city: "Dhaka",
    country: "Bangladesh",
    phone: "+880 1712345678",
    isDefault: true,
  };

  return (
    <main className="min-h-screen bg-gray-50 py-10">

      <div className="max-w-6xl mx-auto px-4">

        {/* Back Button */}

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        {/* Page Heading */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your account information and preferences.
          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Section */}

          <div className="lg:col-span-2 space-y-8">

            {/* Profile Information */}

            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

              <div className="flex items-center justify-between mb-6">

                <div className="flex items-center gap-3">

                  <User size={24} />

                  <h2 className="text-xl font-semibold">
                    Profile Information
                  </h2>

                </div>

                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Active
                </span>

              </div>

              {/* Profile Avatar */}

              <div className="flex items-center gap-5 mb-8">

                <div className="w-20 h-20 rounded-full bg-gray-900 text-white flex items-center justify-center text-3xl font-bold">
                  {customer.name.charAt(0)}
                </div>

                <div>

                  <h3 className="text-xl font-bold text-gray-900">
                    {customer.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    {customer.role}
                  </p>

                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}

                <div>

                  <label className="text-sm text-gray-500">
                    Full Name
                  </label>

                  <div className="flex items-center gap-2 mt-2">

                    <User size={18} className="text-gray-400" />

                    <p className="font-medium">
                      {customer.name}
                    </p>

                  </div>

                </div>

                {/* Email */}

                <div>

                  <label className="text-sm text-gray-500">
                    Email Address
                  </label>

                  <div className="flex items-center gap-2 mt-2">

                    <Mail size={18} className="text-gray-400" />

                    <p className="font-medium break-all">
                      {customer.email}
                    </p>

                  </div>

                </div>

                {/* Role */}

                <div>

                  <label className="text-sm text-gray-500">
                    Account Role
                  </label>

                  <div className="flex items-center gap-2 mt-2">

                    <ShieldCheck size={18} className="text-gray-400" />

                    <p className="font-medium">
                      {customer.role}
                    </p>

                  </div>

                </div>

                {/* Account Creation */}

                <div>

                  <label className="text-sm text-gray-500">
                    Member Since
                  </label>

                  <div className="flex items-center gap-2 mt-2">

                    <CalendarDays size={18} className="text-gray-400" />

                    <p className="font-medium">
                      {customer.createdAt}
                    </p>

                  </div>

                </div>

              </div>

            </section>

            {/* Default Address */}

            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

              <div className="flex items-center justify-between mb-6">

                <div className="flex items-center gap-3">

                  <MapPin size={24} />

                  <h2 className="text-xl font-semibold">
                    Default Shipping Address
                  </h2>

                </div>

                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Default
                </span>

              </div>

              <div className="space-y-4">

                <div className="flex items-start gap-3">

                  <Home size={19} className="text-gray-400 mt-1" />

                  <div>

                    <p className="font-medium">
                      {address.line1}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {address.city}, {address.country}
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <Phone size={19} className="text-gray-400" />

                  <p className="text-sm font-medium">
                    {address.phone}
                  </p>

                </div>

              </div>

              <Link
                href="/addresses"
                className="inline-flex items-center gap-2 mt-6 border border-gray-300 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
              >
                <Edit size={16} />
                Manage Addresses
              </Link>

            </section>

          </div>

          {/* Right Section */}

          <div className="space-y-6">

            {/* Account Status */}

            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

              <h2 className="text-lg font-semibold mb-5">
                Account Status
              </h2>

              <div className="flex items-center gap-3">

                <ShieldCheck size={25} className="text-green-600" />

                <div>

                  <p className="font-semibold text-gray-900">
                    {customer.isActive ? "Active Account" : "Inactive Account"}
                  </p>

                  <p className="text-sm text-gray-500">
                    Your account is currently active.
                  </p>

                </div>

              </div>

            </section>

            {/* Quick Links */}

            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

              <h2 className="text-lg font-semibold mb-5">
                Quick Links
              </h2>

              <div className="space-y-3">

                <Link
                  href="/orders"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
                >

                  <Package size={20} className="text-gray-600" />

                  <span className="font-medium text-sm">
                    My Orders
                  </span>

                </Link>

                <Link
                  href="/addresses"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
                >

                  <MapPin size={20} className="text-gray-600" />

                  <span className="font-medium text-sm">
                    Manage Addresses
                  </span>

                </Link>

                <Link
                  href="/products"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition"
                >

                  <ShoppingBagIcon />

                  <span className="font-medium text-sm">
                    Continue Shopping
                  </span>

                </Link>

              </div>

            </section>

          </div>

        </div>

      </div>

    </main>
  );
}

function ShoppingBagIcon() {
  return <Package size={20} className="text-gray-600" />;
}
