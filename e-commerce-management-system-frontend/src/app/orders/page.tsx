
"use client";

import React, { useState } from "react";
import Link from "next/link";

import {
  Package,
  ArrowLeft,
  Search,
  Eye,
  CalendarDays,
} from "lucide-react";

interface Order {
  orderId: number;
  orderDate: string;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  subTotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  address: string;
}

export default function OrdersPage() {
  const [orders] = useState<Order[]>([
    {
      orderId: 1001,
      orderDate: "2026-12-20",
      status: "Delivered",
      subTotal: 7000,
      shippingFee: 100,
      discount: 500,
      total: 6600,
      address: "Dhanmondi, Dhaka, Bangladesh",
    },
    {
      orderId: 1002,
      orderDate: "2026-12-23",
      status: "Processing",
      subTotal: 4500,
      shippingFee: 100,
      discount: 200,
      total: 4400,
      address: "Uttara, Dhaka, Bangladesh",
    },
    {
      orderId: 1003,
      orderDate: "2026-12-25",
      status: "Pending",
      subTotal: 2500,
      shippingFee: 100,
      discount: 0,
      total: 2600,
      address: "Mirpur, Dhaka, Bangladesh",
    },
    {
      orderId: 1004,
      orderDate: "2026-12-27",
      status: "Shipped",
      subTotal: 8500,
      shippingFee: 100,
      discount: 500,
      total: 8100,
      address: "Banani, Dhaka, Bangladesh",
    },
    {
      orderId: 1005,
      orderDate: "2026-12-28",
      status: "Cancelled",
      subTotal: 3000,
      shippingFee: 100,
      discount: 0,
      total: 3100,
      address: "Gulshan, Dhaka, Bangladesh",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Shipped":
        return "bg-purple-100 text-purple-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.orderId
      .toString()
      .includes(searchTerm);

    const matchesStatus =
      selectedStatus === "All" ||
      order.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <main className="min-h-screen bg-gray-50 py-10">

      <div className="max-w-7xl mx-auto px-4">

        {/* Back Navigation */}

        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8"
        >
          <ArrowLeft size={18} />
          Back to Profile
        </Link>

        {/* Heading */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            My Orders
          </h1>

          <p className="text-gray-500 mt-2">
            View and track all your purchases.
          </p>

        </div>

        {/* Order Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-sm">
              Total Orders
            </p>

            <h2 className="text-2xl font-bold mt-2">
              {orders.length}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-sm">
              Delivered Orders
            </p>

            <h2 className="text-2xl font-bold mt-2 text-green-600">
              {orders.filter((order) => order.status === "Delivered").length}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-sm">
              Active Orders
            </p>

            <h2 className="text-2xl font-bold mt-2 text-blue-600">
              {
                orders.filter((order) =>
                  ["Pending", "Processing", "Shipped"].includes(order.status)
                ).length
              }
            </h2>
          </div>

        </div>

        {/* Search and Filter */}

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm mb-6">

          <div className="flex flex-col md:flex-row gap-4">

            <div className="relative flex-1">

              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search by Order ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-black"
              />

            </div>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            >
              <option value="All">All Orders</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

          </div>

        </div>

        {/* Orders List */}

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="p-6 border-b border-gray-100">

            <h2 className="text-xl font-semibold">
              Order History
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>

          </div>

          {filteredOrders.length === 0 ? (

            <div className="text-center py-16">

              <Package
                size={45}
                className="mx-auto text-gray-400 mb-4"
              />

              <h3 className="text-lg font-semibold">
                No Orders Found
              </h3>

              <p className="text-gray-500 mt-2">
                Try changing your search or filter.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-sm text-left">

                <thead className="bg-gray-50 text-gray-600">

                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Order Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredOrders.map((order) => (

                    <tr
                      key={order.orderId}
                      className="hover:bg-gray-50 transition"
                    >

                      <td className="px-6 py-5 font-semibold">
                        #{order.orderId}
                      </td>

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-2 text-gray-600">
                          <CalendarDays size={16} />
                          {order.orderDate}
                        </div>

                      </td>

                      <td className="px-6 py-5">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}
                        >
                          {order.status}
                        </span>

                      </td>

                      <td className="px-6 py-5 font-semibold">
                        ৳{order.total.toLocaleString()}
                      </td>

                      <td className="px-6 py-5">

                        <Link
                          href={`/orders/${order.orderId}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline"
                        >
                          <Eye size={16} />
                          View Details
                        </Link>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Continue Shopping */}

        <div className="mt-8 text-center">

          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            <Package size={18} />
            Continue Shopping
          </Link>

        </div>

      </div>

    </main>
  );
}
