
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Eye,
  X,
  Package,
  CreditCard,
  MapPin,
} from "lucide-react";

type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

type Order = {
  orderId: number;
  customerName: string;
  customerEmail: string;
  orderDate: string;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: OrderStatus;
  shippingAddress: string;
  items: {
    productName: string;
    quantity: number;
    unitPrice: number;
  }[];
};

const initialOrders: Order[] = [
  {
    orderId: 1001,
    customerName: "Rahim Ahmed",
    customerEmail: "rahim@gmail.com",
    orderDate: "2026-12-28",
    total: 5500,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Pending",
    shippingAddress: "Dhanmondi, Dhaka, Bangladesh",
    items: [
      { productName: "Wireless Headphones", quantity: 1, unitPrice: 2500 },
      { productName: "Smart Watch", quantity: 1, unitPrice: 3000 },
    ],
  },
  {
    orderId: 1002,
    customerName: "Nusrat Jahan",
    customerEmail: "nusrat@gmail.com",
    orderDate: "2026-12-27",
    total: 4200,
    paymentMethod: "Online Payment",
    paymentStatus: "Paid",
    status: "Processing",
    shippingAddress: "Uttara, Dhaka, Bangladesh",
    items: [
      { productName: "Women's Saree", quantity: 1, unitPrice: 4200 },
    ],
  },
  {
    orderId: 1003,
    customerName: "Tanvir Hasan",
    customerEmail: "tanvir@gmail.com",
    orderDate: "2026-12-26",
    total: 7500,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Shipped",
    shippingAddress: "Agrabad, Chattogram, Bangladesh",
    items: [
      { productName: "Office Chair", quantity: 1, unitPrice: 5500 },
      { productName: "Wireless Headphones", quantity: 1, unitPrice: 2000 },
    ],
  },
  {
    orderId: 1004,
    customerName: "Sadia Islam",
    customerEmail: "sadia@gmail.com",
    orderDate: "2026-12-25",
    total: 2500,
    paymentMethod: "Online Payment",
    paymentStatus: "Paid",
    status: "Delivered",
    shippingAddress: "Mirpur, Dhaka, Bangladesh",
    items: [
      { productName: "Wireless Headphones", quantity: 1, unitPrice: 2500 },
    ],
  },
  {
    orderId: 1005,
    customerName: "Imran Hossain",
    customerEmail: "imran@gmail.com",
    orderDate: "2026-12-24",
    total: 3500,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Cancelled",
    shippingAddress: "Sylhet Sadar, Sylhet, Bangladesh",
    items: [
      { productName: "Smart Watch", quantity: 1, unitPrice: 3500 },
    ],
  },
];

const statuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-BD")}`;

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        order.customerName.toLowerCase().includes(search) ||
        order.customerEmail.toLowerCase().includes(search) ||
        String(order.orderId).includes(search);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, statusFilter]);

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const processingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const updateOrderStatus = (
    orderId: number,
    newStatus: OrderStatus
  ) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.orderId === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );

    setSelectedOrder((currentOrder) =>
      currentOrder?.orderId === orderId
        ? { ...currentOrder, status: newStatus }
        : currentOrder
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <ShoppingBag size={16} />
            <span>Admin</span>
            <span>/</span>
            <span>Orders</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Order Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor customer orders and manage their delivery status.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Orders</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {orders.length}
                </h2>
              </div>
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <ShoppingBag size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Orders</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {pendingOrders}
                </h2>
              </div>
              <div className="rounded-lg bg-yellow-50 p-3 text-yellow-600">
                <Clock size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Processing Orders</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {processingOrders}
                </h2>
              </div>
              <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                <Truck size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Delivered Orders</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {deliveredOrders}
                </h2>
              </div>
              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by order ID, customer or email..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Order Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-900">
              All Customer Orders
            </h2>
            <p className="text-sm text-gray-500">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Order ID</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Total</th>
                  <th className="px-5 py-4 font-semibold">Payment</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.orderId}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-semibold text-blue-600">
                      #{order.orderId}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {order.customerName}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {order.customerEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {new Date(
                        `${order.orderDate}T00:00:00`
                      ).toLocaleDateString("en-GB")}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-900">
                      {formatPrice(order.total)}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-gray-700">
                        {order.paymentMethod}
                      </p>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          order.paymentStatus === "Paid"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {order.paymentStatus}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(
                            order.orderId,
                            e.target.value as OrderStatus
                          )
                        }
                        className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[order.status]}`}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        title="View order details"
                        className="rounded-lg border border-gray-200 p-2 text-blue-600 transition hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Order #{selectedOrder.orderId}
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Order details and customer information
                  </p>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close order details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 p-6">
                {/* Customer Information */}
                <div>
                  <h3 className="mb-3 font-semibold text-gray-900">
                    Customer Information
                  </h3>

                  <p className="text-sm text-gray-700">
                    {selectedOrder.customerName}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {selectedOrder.customerEmail}
                  </p>
                </div>

                {/* Shipping Address */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <MapPin size={17} />
                    Shipping Address
                  </h3>

                  <p className="text-sm text-gray-600">
                    {selectedOrder.shippingAddress}
                  </p>
                </div>

                {/* Ordered Items */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <Package size={17} />
                    Ordered Items
                  </h3>

                  <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="w-full min-w-[400px] text-sm">
                      <thead className="bg-gray-50 text-gray-500">
                        <tr>
                          <th className="px-4 py-3 text-left font-medium">
                            Product
                          </th>
                          <th className="px-4 py-3 text-center font-medium">
                            Qty
                          </th>
                          <th className="px-4 py-3 text-right font-medium">
                            Price
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-100">
                        {selectedOrder.items.map((item, index) => (
                          <tr key={`${item.productName}-${index}`}>
                            <td className="px-4 py-3 text-gray-700">
                              {item.productName}
                            </td>
                            <td className="px-4 py-3 text-center text-gray-600">
                              {item.quantity}
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-gray-900">
                              {formatPrice(
                                item.unitPrice * item.quantity
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Payment Information */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                    <CreditCard size={17} />
                    Payment Information
                  </h3>

                  <div className="grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-4">
                    <div>
                      <p className="text-xs text-gray-500">
                        Payment Method
                      </p>
                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {selectedOrder.paymentMethod}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Payment Status
                      </p>
                      <p
                        className={`mt-1 text-sm font-semibold ${
                          selectedOrder.paymentStatus === "Paid"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {selectedOrder.paymentStatus}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Status */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-900">
                    Update Order Status
                  </label>

                  <select
                    value={selectedOrder.status}
                    onChange={(e) =>
                      updateOrderStatus(
                        selectedOrder.orderId,
                        e.target.value as OrderStatus
                      )
                    }
                    className={`w-full rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold outline-none ${statusStyles[selectedOrder.status]}`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <span className="font-semibold text-gray-700">
                    Order Total
                  </span>
                  <span className="text-xl font-bold text-blue-600">
                    {formatPrice(selectedOrder.total)}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
