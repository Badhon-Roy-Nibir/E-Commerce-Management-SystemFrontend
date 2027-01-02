
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import {
  Users,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  ArrowRight,
  CalendarDays,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

// =====================================================
// TYPES
// =====================================================

interface Product {
  productId: number;
  name: string;
  price: number | string;
  stockQuantity: number;
  imageUrl?: string;
  productCategory?: {
    name?: string;
    categoryName?: string;
  };
}

interface User {
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
  roleName: string;
}

interface OrderItem {
  orderItemId?: number;
  productName?: string;
  quantity: number;
  unitPrice?: number | string;
  lineTotal?: number | string;
  product?: {
    productId?: number;
    name?: string;
  };
}

interface Order {
  orderId: number;
  status: string;
  shippingFee: number | string;
  discount: number | string;
  subTotal: number | string;
  Total: number | string;
  createdAt?: string;

  users?: {
    userId: number;
    name: string;
    email: string;
  };

  orderItems?: OrderItem[];

  bill?: {
    billId?: number;
    paymentStatus?: string;
    paymentMethod?: string;
    total?: number | string;
    paidAt?: string | null;
    issuedAt?: string;
  };
}

interface DashboardData {
  users: User[];
  products: Product[];
  orders: Order[];
}

// =====================================================
// CONSTANTS
// =====================================================

const LOW_STOCK_LIMIT = 10;

const managementLinks = [
  {
    title: "Manage Products",
    description: "Add, update, and remove products.",
    href: "/admin/products",
    icon: Package,
  },
  {
    title: "Manage Orders",
    description: "View and update customer orders.",
    href: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Manage Users",
    description: "View and manage registered users.",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Manage Categories",
    description: "Organize your product categories.",
    href: "/admin/categories",
    icon: Package,
  },
];

// =====================================================
// HELPERS
// =====================================================

function formatPrice(value: number) {
  return `৳${value.toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(date?: string) {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusStyle(status: string) {
  switch (status.toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-700";

    case "processing":
      return "bg-blue-100 text-blue-700";

    case "shipped":
      return "bg-purple-100 text-purple-700";

    case "pending":
      return "bg-yellow-100 text-yellow-700";

    case "cancelled":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

function isCancelled(order: Order) {
  return order.status?.toLowerCase() === "cancelled";
}

function isPaid(order: Order) {
  const status = order.bill?.paymentStatus
    ?.trim()
    .toLowerCase();

  return ["paid", "completed", "success"].includes(status || "");
}

function getErrorMessage(error: unknown) {
  const err = error as {
    response?: {
      data?: {
        message?: string;
      };
    };
    message?: string;
  };

  return (
    err.response?.data?.message ||
    err.message ||
    "Something went wrong while loading dashboard data."
  );
}

// =====================================================
// DASHBOARD COMPONENT
// =====================================================

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardData>({
    users: [],
    products: [],
    orders: [],
  });

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // ===================================================
  // FETCH DASHBOARD DATA
  // ===================================================

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const token =
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("access_token");

      if (!token) {
        throw new Error("Authentication required. Please log in again.");
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [ordersResponse, productsResponse, usersResponse] =
        await Promise.all([
          api.get("/orders", { headers }),
          api.get("/products/all-product"),
          api.get("/users/Get-users", { headers }),
        ]);

      const ordersData = ordersResponse.data?.data;
      const productsData = productsResponse.data?.data;
      const usersData = usersResponse.data?.data;

      if (
        !Array.isArray(ordersData) ||
        !Array.isArray(productsData) ||
        !Array.isArray(usersData)
      ) {
        throw new Error(
          "Unexpected API response. Please check your backend response structures."
        );
      }

      setDashboard({
        orders: ordersData,
        products: productsData,
        users: usersData,
      });
    } catch (error) {
      console.error("Dashboard loading failed:", error);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // ===================================================
  // DASHBOARD CALCULATIONS
  // ===================================================

  const { users, products, orders } = dashboard;

  const activeOrders = orders.filter((order) => !isCancelled(order));

  const totalOrderValue = activeOrders.reduce(
    (sum, order) => sum + Number(order.Total || 0),
    0
  );

  // Only bills marked as paid count as collected revenue.
  const paidRevenue = orders
  .filter(isPaid)
  .reduce(
    (sum, order) =>
      sum + Number(order.bill?.total ?? order.Total ?? 0),
    0
  );

  const totalProducts = products.length;

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.stockQuantity) <= LOW_STOCK_LIMIT
  );

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stockQuantity || 0),
    0
  );

  // ===================================================
  // ORDER STATUS CALCULATIONS
  // ===================================================

  const statusDefinitions = [
    {
      label: "Pending",
      icon: Clock,
      color: "bg-yellow-500",
      textColor: "text-yellow-700",
      background: "bg-yellow-100",
    },
    {
      label: "Processing",
      icon: Package,
      color: "bg-blue-500",
      textColor: "text-blue-700",
      background: "bg-blue-100",
    },
    {
      label: "Shipped",
      icon: Truck,
      color: "bg-purple-500",
      textColor: "text-purple-700",
      background: "bg-purple-100",
    },
    {
      label: "Delivered",
      icon: CheckCircle,
      color: "bg-green-500",
      textColor: "text-green-700",
      background: "bg-green-100",
    },
    {
      label: "Cancelled",
      icon: XCircle,
      color: "bg-red-500",
      textColor: "text-red-700",
      background: "bg-red-100",
    },
  ];

  const orderStatuses = statusDefinitions.map((definition) => ({
    ...definition,
    count: orders.filter(
      (order) =>
        order.status?.toLowerCase() ===
        definition.label.toLowerCase()
    ).length,
  }));

  const statusChartData = orderStatuses.map((status) => ({
    status: status.label,
    orders: status.count,
  }));

  // ===================================================
  // MONTHLY ANALYTICS
  // ===================================================

  const monthlyData = (() => {
  const now = new Date();

  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - (5 - index),
      1
    );

    return {
      year: date.getFullYear(),
      month: date.getMonth(),
      label: date.toLocaleDateString("en-US", {
        month: "short",
      }),
      orders: 0,
      revenue: 0,
    };
  });

  orders.forEach((order) => {
    // Use Bill issuedAt if Order createdAt is unavailable.
    const orderDate = order.createdAt || order.bill?.issuedAt;

    if (!orderDate) return;

    const date = new Date(orderDate);

    if (Number.isNaN(date.getTime())) return;

    const monthData = months.find(
      (month) =>
        month.year === date.getFullYear() &&
        month.month === date.getMonth()
    );

    if (!monthData) return;

    monthData.orders += 1;

    if (isPaid(order)) {
      // Use actual payment date for revenue reporting.
      const paidDate = order.bill?.paidAt
        ? new Date(order.bill.paidAt)
        : date;

      if (Number.isNaN(paidDate.getTime())) return;

      const paidMonth = months.find(
        (month) =>
          month.year === paidDate.getFullYear() &&
          month.month === paidDate.getMonth()
      );

      if (paidMonth) {
        paidMonth.revenue += Number(
          order.bill?.total ?? order.Total ?? 0
        );
      }
    }
  });

  return months;
})();

  // ===================================================
  // TOP-SELLING PRODUCTS
  // ===================================================

  const topProducts = (() => {
    const productMap = new Map<
      string,
      {
        name: string;
        sold: number;
        revenue: number;
      }
    >();

    activeOrders.forEach((order) => {
      order.orderItems?.forEach((item) => {
        const productName =
          item.productName ||
          item.product?.name ||
          "Unknown Product";

        const existing = productMap.get(productName);

        if (existing) {
          existing.sold += Number(item.quantity || 0);
          existing.revenue += Number(item.lineTotal || 0);
        } else {
          productMap.set(productName, {
            name: productName,
            sold: Number(item.quantity || 0),
            revenue: Number(item.lineTotal || 0),
          });
        }
      });
    });

    return Array.from(productMap.values())
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5);
  })();

  // ===================================================
  // RECENT ORDERS
  // ===================================================

  const recentOrders = [...orders]
    .sort((a, b) => {
      if (a.createdAt && b.createdAt) {
        return (
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
        );
      }

      return b.orderId - a.orderId;
    })
    .slice(0, 5);

  // ===================================================
  // STATISTICS
  // ===================================================

  const statistics = [
    {
      title: "Total Users",
      value: users.length.toLocaleString("en-BD"),
      icon: Users,
      color: "bg-blue-100 text-blue-600",
      description: "Registered users",
    },
    {
      title: "Total Products",
      value: totalProducts.toLocaleString("en-BD"),
      icon: Package,
      color: "bg-purple-100 text-purple-600",
      description: `${totalStock.toLocaleString("en-BD")} units in stock`,
    },
    {
      title: "Total Orders",
      value: orders.length.toLocaleString("en-BD"),
      icon: ShoppingBag,
      color: "bg-orange-100 text-orange-600",
      description: `${activeOrders.length} non-cancelled orders`,
    },
    {
      title: "Paid Revenue",
      value: formatPrice(paidRevenue),
      icon: DollarSign,
      color: "bg-green-100 text-green-600",
      description: "Successfully paid orders",
    },
  ];

  // ===================================================
  // LOADING STATE
  // ===================================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="font-medium text-gray-600">
            Loading dashboard...
          </p>
        </div>
      </main>
    );
  }

  // ===================================================
  // ERROR STATE
  // ===================================================

  if (errorMessage) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <AlertTriangle
            size={42}
            className="mx-auto mb-4 text-red-500"
          />

          <h2 className="text-xl font-bold text-gray-900">
            Dashboard Loading Failed
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            {errorMessage}
          </p>

          <button
            onClick={fetchDashboardData}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // ===================================================
  // MAIN DASHBOARD
  // ===================================================

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-blue-600">
              Administration
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-gray-500">
              Welcome back! Here is your store overview.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchDashboardData}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              View Store
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>

                <p className="mt-4 text-sm text-gray-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* FINANCIAL SUMMARY */}

        <section className="mb-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Non-cancelled Order Value
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              {formatPrice(totalOrderValue)}
            </h2>

            <p className="mt-2 text-xs text-gray-400">
              Includes orders awaiting payment.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Low Stock Products
            </p>

            <h2 className="mt-2 text-2xl font-bold text-orange-600">
              {lowStockProducts.length}
            </h2>

            <p className="mt-2 text-xs text-gray-400">
              Products with {LOW_STOCK_LIMIT} or fewer units.
            </p>
          </div>
        </section>

        {/* ANALYTICS HEADER */}

        <section className="mb-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Store Analytics
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Performance based on your actual database records.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={18} />
              Last 6 months
            </div>
          </div>
        </section>

        {/* REVENUE CHART */}

        <section className="mb-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Monthly Paid Revenue
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Revenue from orders with paid payment status.
            </p>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#2563eb"
                    stopOpacity={0.3}
                  />

                  <stop
                    offset="95%"
                    stopColor="#2563eb"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="label" />

              <YAxis
                tickFormatter={(value) =>
                  `৳${Number(value) / 1000}k`
                }
              />

              <Tooltip
                formatter={(value) => [
                  formatPrice(Number(value)),
                  "Paid Revenue",
                ]}
              />

              <Legend />

              <Area
                type="monotone"
                dataKey="revenue"
                name="Paid Revenue"
                stroke="#2563eb"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        {/* MONTHLY ORDERS AND ORDER STATUS */}

        <section className="mb-8 grid gap-6 lg:grid-cols-2">

          {/* MONTHLY ORDERS */}

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-gray-900">
                Monthly Orders
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Orders received each month.
              </p>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis dataKey="label" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="orders"
                  name="Orders"
                  fill="#16a34a"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* ORDER STATUS */}

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-gray-900">
                Order Status Distribution
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Orders grouped by current status.
              </p>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={statusChartData}
                layout="vertical"
                margin={{ left: 15, right: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                  type="number"
                  allowDecimals={false}
                />

                <YAxis
                  type="category"
                  dataKey="status"
                  width={85}
                />

                <Tooltip />

                <Bar
                  dataKey="orders"
                  name="Orders"
                  fill="#9333ea"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* ORDER STATUS CARDS */}

        <section className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="mb-5 text-lg font-bold text-gray-900">
            Order Status Overview
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {orderStatuses.map((status) => {
              const Icon = status.icon;

              return (
                <div
                  key={status.label}
                  className="rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-lg p-2 ${status.background} ${status.textColor}`}
                    >
                      <Icon size={20} />
                    </span>

                    <span className="text-2xl font-bold text-gray-900">
                      {status.count}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium text-gray-600">
                    {status.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* TOP SELLING PRODUCTS */}

        <section className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Top Selling Products
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Products ranked by units sold across non-cancelled orders.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Units Sold</th>
                  <th className="px-4 py-3 font-medium">Order Value</th>
                </tr>
              </thead>

              <tbody>
                {topProducts.length > 0 ? (
                  topProducts.map((product, index) => (
                    <tr
                      key={product.name}
                      className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                    >
                      <td className="px-4 py-4 font-semibold text-gray-800">
                        <span className="mr-3 text-gray-400">
                          #{index + 1}
                        </span>
                        {product.name}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {product.sold}
                      </td>

                      <td className="px-4 py-4 font-semibold text-gray-900">
                        {formatPrice(product.revenue)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-8 text-center text-gray-400"
                    >
                      No sales data available yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* LOW STOCK PRODUCTS */}

        <section className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Low Stock Alerts
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Products that may need restocking.
              </p>
            </div>

            <Link
              href="/admin/inventory"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Manage Inventory
              <ArrowRight size={16} />
            </Link>
          </div>

          {lowStockProducts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Available Stock</th>
                  </tr>
                </thead>

                <tbody>
                  {lowStockProducts.slice(0, 5).map((product) => (
                    <tr
                      key={product.productId}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="px-4 py-4 font-semibold text-gray-800">
                        {product.name}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {formatPrice(Number(product.price))}
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                          <AlertTriangle size={14} />
                          {product.stockQuantity} units
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="rounded-lg bg-green-50 p-5 text-center text-sm font-medium text-green-700">
              All products have sufficient stock.
            </p>
          )}
        </section>

        {/* RECENT ORDERS */}

        <section className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="text-xl font-bold text-gray-900">
              Recent Orders
            </h2>

            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Orders
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <tr
                      key={order.orderId}
                      className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                    >
                      <td className="px-4 py-4 font-semibold text-gray-800">
                        #{order.orderId}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {order.users?.name || "Unknown"}
                      </td>

                      <td className="px-4 py-4 text-gray-500">
                        {formatDate(order.createdAt)}
                      </td>

                      <td className="px-4 py-4 font-medium text-gray-800">
                        {formatPrice(Number(order.Total || 0))}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isPaid(order)
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {order.bill?.paymentStatus || "Unknown"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            order.status || ""
                          )}`}
                        >
                          {order.status || "Unknown"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-gray-400"
                    >
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* MANAGEMENT LINKS */}

        <section className="mb-8">
          <h2 className="mb-5 text-xl font-bold text-gray-900">
            Management
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {managementLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-lg bg-blue-100 p-3 text-blue-600">
                      <Icon size={24} />
                    </span>

                    <ArrowRight
                      size={18}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                    />
                  </div>

                  <h3 className="font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}

        <div className="border-t border-gray-200 pt-5 text-center text-sm text-gray-400">
          E-Commerce Management System - Admin Panel
        </div>
      </div>
    </main>
  );
}
