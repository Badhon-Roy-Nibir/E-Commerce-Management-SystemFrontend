
"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Users,
  Download,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const monthlySales = [
  { month: "Jan", revenue: 45000, orders: 120 },
  { month: "Feb", revenue: 52000, orders: 145 },
  { month: "Mar", revenue: 48000, orders: 132 },
  { month: "Apr", revenue: 65000, orders: 170 },
  { month: "May", revenue: 58000, orders: 155 },
  { month: "Jun", revenue: 72000, orders: 190 },
  { month: "Jul", revenue: 68000, orders: 180 },
  { month: "Aug", revenue: 85000, orders: 220 },
  { month: "Sep", revenue: 78000, orders: 205 },
  { month: "Oct", revenue: 92000, orders: 245 },
  { month: "Nov", revenue: 105000, orders: 280 },
  { month: "Dec", revenue: 120000, orders: 310 },
];

const paymentData = [
  { name: "Cash on Delivery", value: 45 },
  { name: "Credit/Debit Card", value: 30 },
  { name: "Mobile Banking", value: 25 },
];

const paymentColors = ["#6366f1", "#10b981", "#f59e0b"];

const topProducts = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    sold: 320,
    revenue: 800000,
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    sold: 280,
    revenue: 560000,
  },
  {
    name: "Men's T-Shirt",
    category: "Fashion",
    sold: 240,
    revenue: 360000,
  },
  {
    name: "Running Shoes",
    category: "Footwear",
    sold: 190,
    revenue: 570000,
  },
  {
    name: "Travel Backpack",
    category: "Accessories",
    sold: 150,
    revenue: 300000,
  },
];

const formatCurrency = (amount: number) =>
  `৳${amount.toLocaleString("en-BD")}`;

export default function AdminReportsPage() {
  const [period, setPeriod] = useState("12");

  const filteredSales = useMemo(() => {
    const count = Number(period);
    return monthlySales.slice(-count);
  }, [period]);

  const totalRevenue = filteredSales.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const totalOrders = filteredSales.reduce(
    (sum, item) => sum + item.orders,
    0
  );

  const averageOrderValue =
    totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const reportCards = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      icon: DollarSign,
      color: "bg-indigo-100 text-indigo-600",
      description: "Revenue in selected period",
    },
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString(),
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-600",
      description: "Orders in selected period",
    },
    {
      title: "Average Order Value",
      value: formatCurrency(averageOrderValue),
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
      description: "Revenue divided by orders",
    },
    {
      title: "Active Customers",
      value: "1,250",
      icon: Users,
      color: "bg-orange-100 text-orange-600",
      description: "Demo customer statistic",
    },
  ];

  const handleExport = () => {
    const headers = ["Month", "Revenue", "Orders"];

    const rows = filteredSales.map((item) => [
      item.month,
      item.revenue,
      item.orders,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sales-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3">
                <BarChart3 className="h-7 w-7 text-indigo-600" />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Reports & Analytics
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Monitor your store's sales and business performance.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
            >
              <option value="3">Last 3 months</option>
              <option value="6">Last 6 months</option>
              <option value="12">Last 12 months</option>
            </select>

            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {reportCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {card.title}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {card.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-500">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Revenue Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Revenue Overview
            </h2>
            <p className="text-sm text-gray-500">
              Monthly revenue performance.
            </p>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredSales}>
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
                      stopColor="#6366f1"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="#6366f1"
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
                  tickFormatter={(value) =>
                    `৳${Number(value) / 1000}k`
                  }
                />

                <Tooltip
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    "Revenue",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders and Payment Methods */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Orders Chart */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Monthly Orders
            </h2>
            <p className="mb-6 text-sm text-gray-500">
              Number of orders received each month.
            </p>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredSales}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="orders"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                    name="Orders"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Payment Methods
            </h2>
            <p className="mb-6 text-sm text-gray-500">
              Distribution of payment methods.
            </p>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    innerRadius={55}
                    paddingAngle={4}
                    label={({ percent }) =>
                      `${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                  >
                    {paymentData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={paymentColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => `${value}%`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Top Selling Products
            </h2>
            <p className="text-sm text-gray-500">
              Products with the highest sales performance.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Product
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Category
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Units Sold
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Revenue
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {topProducts.map((product) => (
                  <tr
                    key={product.name}
                    className="hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                      {product.name}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {product.category}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {product.sold}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                      {formatCurrency(product.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Report Note */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> These reports currently use sample data.
            Connect the backend order and payment records to display
            actual store performance.
          </p>
        </div>

      </div>
    </div>
  );
}
