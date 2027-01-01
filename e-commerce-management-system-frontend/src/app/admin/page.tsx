
"use client";

import Link from "next/link";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from "recharts";

import {
  Users,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  ArrowRight,
  LayoutDashboard,
  CreditCard,
  Activity,
  CalendarDays,
} from "lucide-react";

// ===============================
// STATISTICS
// ===============================

const statistics = [
  {
    title: "Total Users",
    value: "1,250",
    change: "+12.5%",
    positive: true,
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Products",
    value: "350",
    change: "+8.2%",
    positive: true,
    icon: Package,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Orders",
    value: "860",
    change: "+15.3%",
    positive: true,
    icon: ShoppingBag,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Total Revenue",
    value: "৳450,000",
    change: "+18.7%",
    positive: true,
    icon: DollarSign,
    color: "bg-green-100 text-green-600",
  },
];

// ===============================
// REVENUE DATA
// ===============================

const revenueData = [
  { month: "Jul", revenue: 25000, expenses: 12000 },
  { month: "Aug", revenue: 32000, expenses: 15000 },
  { month: "Sep", revenue: 28000, expenses: 14000 },
  { month: "Oct", revenue: 45000, expenses: 22000 },
  { month: "Nov", revenue: 52000, expenses: 26000 },
  { month: "Dec", revenue: 68000, expenses: 30000 },
];

// ===============================
// MONTHLY ORDER DATA
// ===============================

const monthlyOrderData = [
  { month: "Jul", orders: 120 },
  { month: "Aug", orders: 145 },
  { month: "Sep", orders: 130 },
  { month: "Oct", orders: 190 },
  { month: "Nov", orders: 220 },
  { month: "Dec", orders: 255 },
];

// ===============================
// CATEGORY SALES DATA
// ===============================

const categorySalesData = [
  { name: "Electronics", value: 450 },
  { name: "Fashion", value: 300 },
  { name: "Home & Living", value: 200 },
  { name: "Accessories", value: 150 },
  { name: "Others", value: 100 },
];

const categoryColors = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#9333ea",
  "#64748b",
];

// ===============================
// ORDER STATUS DATA
// ===============================

const orderStatuses = [
  {
    label: "Pending",
    count: 120,
    icon: Clock,
    color: "bg-yellow-500",
    textColor: "text-yellow-700",
    background: "bg-yellow-100",
  },
  {
    label: "Processing",
    count: 180,
    icon: Package,
    color: "bg-blue-500",
    textColor: "text-blue-700",
    background: "bg-blue-100",
  },
  {
    label: "Shipped",
    count: 95,
    icon: Truck,
    color: "bg-purple-500",
    textColor: "text-purple-700",
    background: "bg-purple-100",
  },
  {
    label: "Delivered",
    count: 420,
    icon: CheckCircle,
    color: "bg-green-500",
    textColor: "text-green-700",
    background: "bg-green-100",
  },
  {
    label: "Cancelled",
    count: 45,
    icon: XCircle,
    color: "bg-red-500",
    textColor: "text-red-700",
    background: "bg-red-100",
  },
];

const statusChartData = [
  { status: "Pending", orders: 120 },
  { status: "Processing", orders: 180 },
  { status: "Shipped", orders: 95 },
  { status: "Delivered", orders: 420 },
  { status: "Cancelled", orders: 45 },
];

// ===============================
// RECENT ORDERS
// ===============================

const recentOrders = [
  {
    id: 1001,
    customer: "John Doe",
    date: "Dec 20, 2026",
    amount: 6600,
    status: "Delivered",
  },
  {
    id: 1002,
    customer: "Sarah Smith",
    date: "Dec 18, 2026",
    amount: 4400,
    status: "Processing",
  },
  {
    id: 1003,
    customer: "Michael Brown",
    date: "Dec 15, 2026",
    amount: 2600,
    status: "Pending",
  },
  {
    id: 1004,
    customer: "David Wilson",
    date: "Dec 12, 2026",
    amount: 8100,
    status: "Shipped",
  },
  {
    id: 1005,
    customer: "Emily Davis",
    date: "Dec 10, 2026",
    amount: 3100,
    status: "Cancelled",
  },
];

// ===============================
// TOP SELLING PRODUCTS
// ===============================

const topProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    sold: 320,
    revenue: 800000,
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    sold: 280,
    revenue: 1260000,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Electronics",
    sold: 210,
    revenue: 630000,
  },
  {
    id: 4,
    name: "Men's T-Shirt",
    category: "Fashion",
    sold: 180,
    revenue: 360000,
  },
];

// ===============================
// MANAGEMENT LINKS
// ===============================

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
    icon: LayoutDashboard,
  },
];

// ===============================
// STATUS STYLE
// ===============================

function getStatusStyle(status: string) {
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
}

// ===============================
// FORMAT PRICE
// ===============================

function formatPrice(amount: number) {
  return `৳${amount.toLocaleString("en-BD")}`;
}

// ===============================
// ADMIN DASHBOARD
// ===============================

export default function AdminDashboardPage() {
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

          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            View Store
            <ArrowRight size={16} />
          </Link>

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

                <div className="mt-4 flex items-center gap-2 text-sm">

                  <TrendingUp
                    size={16}
                    className="text-green-600"
                  />

                  <span className="font-semibold text-green-600">
                    {stat.change}
                  </span>

                  <span className="text-gray-400">
                    compared to last month
                  </span>

                </div>

              </div>
            );
          })}

        </section>

        {/* ANALYTICS HEADER */}

        <section className="mb-6">

          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Store Analytics
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Detailed insights into your store performance.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={18} />
              July - December 2026
            </div>

          </div>

        </section>

        {/* REVENUE AND EXPENSES */}

        <section className="mb-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Revenue & Expenses
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Monthly financial performance
              </p>
            </div>

            <div className="rounded-lg bg-green-50 px-4 py-2">
              <p className="text-xs text-gray-500">
                December Revenue
              </p>

              <p className="text-lg font-bold text-green-600">
                ৳68,000
              </p>
            </div>

          </div>

          <ResponsiveContainer width="100%" height={320}>

            <AreaChart data={revenueData}>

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

              <XAxis dataKey="month" />

              <YAxis
                tickFormatter={(value) => `৳${value / 1000}k`}
              />

              <Tooltip
                formatter={(value, name) => [
                  formatPrice(Number(value)),
                  name === "revenue" ? "Revenue" : "Expenses",
                ]}
              />

              <Legend />

              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#2563eb"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />

              <Line
                type="monotone"
                dataKey="expenses"
                name="Expenses"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 4 }}
              />

            </AreaChart>

          </ResponsiveContainer>

        </section>

        {/* MONTHLY ORDERS AND CATEGORY SALES */}

        <section className="mb-8 grid gap-6 lg:grid-cols-2">

          {/* MONTHLY ORDERS */}

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-5">
              <h3 className="text-lg font-bold text-gray-900">
                Monthly Orders
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Total orders received each month
              </p>
            </div>

            <ResponsiveContainer width="100%" height={300}>

              <BarChart data={monthlyOrderData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis dataKey="month" />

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

          {/* CATEGORY SALES */}

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-5">
              <h3 className="text-lg font-bold text-gray-900">
                Sales by Category
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Distribution of products sold by category
              </p>
            </div>

            <ResponsiveContainer width="100%" height={300}>

              <PieChart>

                <Pie
                  data={categorySalesData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={55}
                  paddingAngle={3}
                  label
                >

                  {categorySalesData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={categoryColors[index]}
                    />
                  ))}

                </Pie>

                <Tooltip />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </section>

        {/* ORDER STATUS GRAPH */}

        <section className="mb-8 grid gap-6 lg:grid-cols-2">

          {/* ORDER STATUS CHART */}

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

            <div className="mb-5">
              <h3 className="text-lg font-bold text-gray-900">
                Order Status Distribution
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Orders grouped by current status
              </p>
            </div>

            <ResponsiveContainer width="100%" height={320}>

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

          {/* ORDER STATUS CARDS */}

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

            <h3 className="mb-5 text-lg font-bold text-gray-900">
              Order Status Overview
            </h3>

            <div className="space-y-5">

              {orderStatuses.map((status) => {
                const Icon = status.icon;

                return (
                  <div key={status.label}>

                    <div className="mb-2 flex items-center justify-between">

                      <div className="flex items-center gap-2">

                        <span
                          className={`rounded-lg p-2 ${status.background} ${status.textColor}`}
                        >
                          <Icon size={18} />
                        </span>

                        <span className="text-sm font-medium text-gray-700">
                          {status.label}
                        </span>

                      </div>

                      <span className="font-bold text-gray-900">
                        {status.count}
                      </span>

                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                      <div
                        className={`h-full rounded-full ${status.color}`}
                        style={{
                          width: `${(status.count / 860) * 100}%`,
                        }}
                      />

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* TOP SELLING PRODUCTS */}

        <section className="mb-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Top Selling Products
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Products with the highest sales volume
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[600px] text-left text-sm">

              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Units Sold</th>
                  <th className="px-4 py-3 font-medium">Revenue</th>
                </tr>
              </thead>

              <tbody>

                {topProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                  >

                    <td className="px-4 py-4 font-semibold text-gray-800">
                      {product.name}
                    </td>

                    <td className="px-4 py-4 text-gray-500">
                      {product.category}
                    </td>

                    <td className="px-4 py-4 text-gray-700">
                      {product.sold}
                    </td>

                    <td className="px-4 py-4 font-semibold text-gray-900">
                      {formatPrice(product.revenue)}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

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
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody>

                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                  >

                    <td className="px-4 py-4 font-semibold text-gray-800">
                      #{order.id}
                    </td>

                    <td className="px-4 py-4 text-gray-700">
                      {order.customer}
                    </td>

                    <td className="px-4 py-4 text-gray-500">
                      {order.date}
                    </td>

                    <td className="px-4 py-4 font-medium text-gray-800">
                      {formatPrice(order.amount)}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <Link
                        href={`/orders/${order.id}`}
                        className="font-semibold text-blue-600 hover:underline"
                      >
                        Details
                      </Link>
                    </td>

                  </tr>
                ))}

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

        {/* FOOTER INFORMATION */}

        <div className="border-t border-gray-200 pt-5 text-center text-sm text-gray-400">
          E-Commerce Management System - Admin Panel
        </div>

      </div>

    </main>
  );
}
