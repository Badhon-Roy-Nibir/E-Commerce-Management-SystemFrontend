
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Eye,
  Trash2,
  ShoppingBag,
  X,
  CheckCircle,
  Clock,
  Filter,
  Loader2,
  Package,
  CreditCard,
  CalendarDays,
} from "lucide-react";
import api from "@/lib/axios";

type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

interface Customer {
  userId: number;
  name: string;
  email: string;
}

interface Product {
  productId: number;
  name: string;
}

interface OrderItem {
  orderItemId: number;
  productName?: string;
  quantity: number;
  unitPrice: number | string;
  lineTotal: number | string;
  product?: Product;
}

interface Bill {
  billId: number;
  paymentMethod: string;
  paymentStatus: string;
  subtotal: number | string;
  total: number | string;
  transactionId?: string;
  issuedAt?: string;
  paidAt?: string | null;
}

interface Order {
  orderId: number;
  status: OrderStatus;
  shippingFee: number | string;
  discount: number | string;
  subTotal: number | string;
  Total: number | string;
  address: string;
  createdAt?: string;
  users?: Customer;
  orderItems?: OrderItem[];
  bill?: Bill | null;
}

const statuses: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const getToken = () => {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token")
  );
};

const formatPrice = (price: number | string) =>
  `৳${Number(price || 0).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const isPaid = (order: Order) => {
  const paymentStatus = order.bill?.paymentStatus
    ?.trim()
    .toLowerCase();

  return ["paid", "completed", "success"].includes(
    paymentStatus || ""
  );
};

const getOrderDate = (order: Order) =>
  order.createdAt || order.bill?.issuedAt || null;

const formatDate = (date?: string | null) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusStyle = (status: OrderStatus) => {
  switch (status) {
    case "DELIVERED":
      return "bg-green-100 text-green-700";
    case "CANCELLED":
      return "bg-red-100 text-red-700";
    case "SHIPPED":
      return "bg-blue-100 text-blue-700";
    case "PROCESSING":
      return "bg-purple-100 text-purple-700";
    case "CONFIRMED":
      return "bg-indigo-100 text-indigo-700";
    default:
      return "bg-orange-100 text-orange-700";
  }
};

const getPaymentStyle = (status?: string) => {
  switch (status?.trim().toLowerCase()) {
    case "paid":
    case "completed":
    case "success":
      return "bg-green-100 text-green-700";

    case "failed":
      return "bg-red-100 text-red-700";

    case "cancelled":
      return "bg-gray-100 text-gray-700";

    default:
      return "bg-orange-100 text-orange-700";
  }
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedOrder, setSelectedOrder] =
    useState<Order | null>(null);

  const [updatingId, setUpdatingId] =
    useState<number | null>(null);

  const [deletingId, setDeletingId] =
    useState<number | null>(null);

  // Fetch all orders
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setPageError("");

      const token = getToken();

      if (!token) {
        setPageError(
          "Please log in first. Authentication token not found."
        );
        return;
      }

      const response = await api.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const responseData =
        response.data?.data ?? response.data;

      if (!Array.isArray(responseData)) {
        throw new Error("Invalid orders response from server.");
      }

      setOrders(responseData);
    } catch (err: any) {
      console.error("Failed to fetch orders:", err);

      if (err.response?.status === 401) {
        setPageError(
          "Your login session is invalid or expired."
        );
      } else if (err.response?.status === 403) {
        setPageError(
          "You do not have permission to access orders."
        );
      } else {
        setPageError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load orders."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Search and filter
  const filteredOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return orders.filter((order) => {
      const customerName = order.users?.name || "";
      const customerEmail = order.users?.email || "";

      const matchesSearch =
        String(order.orderId).includes(search) ||
        customerName.toLowerCase().includes(search) ||
        customerEmail.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, statusFilter]);

  // Summary statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "PENDING"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "DELIVERED"
  ).length;

  const paidOrders = orders.filter(isPaid).length;

  const totalRevenue = orders
    .filter(isPaid)
    .reduce(
      (sum, order) =>
        sum +
        Number(order.bill?.total ?? order.Total ?? 0),
      0
    );

  // Update order status
  const updateStatus = async (
    orderId: number,
    status: OrderStatus
  ) => {
    try {
      setUpdatingId(orderId);

      const token = getToken();

      if (!token) {
        alert("Authentication required. Please log in again.");
        return;
      }

      await api.patch(
        `/orders/${orderId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders((previous) =>
        previous.map((order) =>
          order.orderId === orderId
            ? { ...order, status }
            : order
        )
      );

      setSelectedOrder((previous) =>
        previous?.orderId === orderId
          ? { ...previous, status }
          : previous
      );

      alert("Order status updated successfully.");
    } catch (err: any) {
      console.error("Order status update failed:", err);

      alert(
        err.response?.data?.message ||
          "Failed to update order status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete order
  const handleDelete = async (orderId: number) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete order #${orderId}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(orderId);

      const token = getToken();

      if (!token) {
        alert("Authentication required. Please log in again.");
        return;
      }

      await api.delete(`/orders/${orderId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders((previous) =>
        previous.filter(
          (order) => order.orderId !== orderId
        )
      );

      if (selectedOrder?.orderId === orderId) {
        setSelectedOrder(null);
      }
    } catch (err: any) {
      console.error("Order deletion failed:", err);

      alert(
        err.response?.data?.message ||
          "Failed to delete order. Check your permissions."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
              Manage customer orders, payments and delivery status.
            </p>
          </div>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Orders
          </button>
        </div>

        {/* Error */}
        {pageError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {pageError}

            <button
              onClick={fetchOrders}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Orders
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalOrders}
                </h2>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <ShoppingBag size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Pending Orders
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {pendingOrders}
                </h2>
              </div>

              <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
                <Clock size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Delivered Orders
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {deliveredOrders}
                </h2>
              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Paid Revenue
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {formatPrice(totalRevenue)}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {paidOrders} paid orders
                </p>
              </div>

              <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                <Package size={24} />
              </div>
            </div>
          </div>

        </div>

        {/* Search and Filters */}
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
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                placeholder="Search order ID or customer..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">
                  All Order Statuses
                </option>

                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-900">
              All Orders
            </h2>

            <p className="text-sm text-gray-500">
              Showing {filteredOrders.length} of {totalOrders} orders
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Order
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Date
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Customer
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Products
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Total
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Payment
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {loading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      <Loader2 className="mx-auto mb-2 animate-spin" />
                      Loading orders...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.orderId}
                        className="transition hover:bg-gray-50"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-900">
                            #{order.orderId}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {formatDate(getOrderDate(order))}
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-900">
                            {order.users?.name || "Customer"}
                          </p>

                          <p className="text-xs text-gray-500">
                            {order.users?.email || "N/A"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span className="font-medium text-gray-700">
                            {order.orderItems?.length || 0}
                          </span>

                          <span className="ml-1 text-xs text-gray-400">
                            items
                          </span>
                        </td>

                        <td className="px-5 py-4 font-semibold text-gray-900">
                          {formatPrice(
                            order.bill?.total ?? order.Total
                          )}
                        </td>

                        <td className="px-5 py-4">
                          <div className="space-y-1">
                            <span
                              className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getPaymentStyle(
                                order.bill?.paymentStatus
                              )}`}
                            >
                              {order.bill?.paymentStatus ||
                                "Not Available"}
                            </span>

                            <p className="text-xs text-gray-500">
                              {order.bill?.paymentMethod || "N/A"}
                            </p>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() =>
                                setSelectedOrder(order)
                              }
                              title="View order"
                              className="rounded-lg border border-gray-200 p-2 text-blue-600 transition hover:bg-blue-50"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(order.orderId)
                              }
                              disabled={
                                deletingId === order.orderId
                              }
                              title="Delete order"
                              className="rounded-lg border border-gray-200 p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              {deletingId === order.orderId ? (
                                <Loader2
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredOrders.length === 0 && (
                      <tr>
                        <td
                          colSpan={8}
                          className="px-5 py-12 text-center text-gray-500"
                        >
                          No orders found.
                        </td>
                      </tr>
                    )}
                  </>
                )}

              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Order #{selectedOrder.orderId}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    View order and customer information.
                  </p>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">

                {/* Customer Information */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    Customer Information
                  </h3>

                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">
                    <p className="font-medium text-gray-900">
                      {selectedOrder.users?.name ||
                        "Not available"}
                    </p>

                    <p className="mt-1 text-gray-500">
                      {selectedOrder.users?.email ||
                        "Not available"}
                    </p>

                    <p className="mt-3 text-gray-700">
                      <span className="font-medium">
                        Delivery Address:{" "}
                      </span>
                      {selectedOrder.address || "Not available"}
                    </p>

                    <p className="mt-3 text-gray-500">
                      <CalendarDays
                        size={14}
                        className="mr-1 inline"
                      />
                      Order Date:{" "}
                      {formatDate(getOrderDate(selectedOrder))}
                    </p>
                  </div>
                </div>

                {/* Products */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    Ordered Products
                  </h3>

                  <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="w-full min-w-[450px] text-sm">
                      <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                          <th className="px-4 py-3 text-left">
                            Product
                          </th>

                          <th className="px-4 py-3 text-center">
                            Qty
                          </th>

                          <th className="px-4 py-3 text-right">
                            Price
                          </th>

                          <th className="px-4 py-3 text-right">
                            Subtotal
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-100">
                        {(selectedOrder.orderItems || []).map(
                          (item) => (
                            <tr key={item.orderItemId}>
                              <td className="px-4 py-3 font-medium text-gray-800">
                                {item.productName ||
                                  item.product?.name ||
                                  "Product"}
                              </td>

                              <td className="px-4 py-3 text-center">
                                {item.quantity}
                              </td>

                              <td className="px-4 py-3 text-right">
                                {formatPrice(item.unitPrice)}
                              </td>

                              <td className="px-4 py-3 text-right font-semibold">
                                {formatPrice(item.lineTotal)}
                              </td>
                            </tr>
                          )
                        )}

                        {(!selectedOrder.orderItems ||
                          selectedOrder.orderItems.length === 0) && (
                          <tr>
                            <td
                              colSpan={4}
                              className="px-4 py-5 text-center text-gray-500"
                            >
                              No product details available.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Payment Summary */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    Payment Summary
                  </h3>

                  <div className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">

                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Subtotal
                      </span>

                      <span>
                        {formatPrice(selectedOrder.subTotal)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Discount (
                        {Number(selectedOrder.subTotal) > 0
                          ? (
                              (Number(selectedOrder.discount) /
                                Number(selectedOrder.subTotal)) *
                              100
                            ).toFixed(1)
                          : "0.0"}
                        %)
                      </span>

                      <span className="font-medium text-green-600">
                        -{formatPrice(selectedOrder.discount)}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Shipping Fee
                      </span>

                      <span>
                        {formatPrice(selectedOrder.shippingFee)}
                      </span>
                    </div>

                    <div className="flex justify-between border-t border-gray-200 pt-3 font-bold text-gray-900">
                      <span>Total</span>

                      <span>
                        {formatPrice(
                          selectedOrder.bill?.total ??
                            selectedOrder.Total
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bill Information */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    Bill Information
                  </h3>

                  <div className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">

                    <p>
                      <CreditCard
                        size={15}
                        className="mr-2 inline text-gray-500"
                      />

                      <span className="text-gray-500">
                        Payment Method:{" "}
                      </span>

                      {selectedOrder.bill?.paymentMethod ||
                        "Not available"}
                    </p>

                    <p>
                      <span className="text-gray-500">
                        Payment Status:{" "}
                      </span>

                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${getPaymentStyle(
                          selectedOrder.bill?.paymentStatus
                        )}`}
                      >
                        {selectedOrder.bill?.paymentStatus ||
                          "Not available"}
                      </span>
                    </p>

                    <p>
                      <span className="text-gray-500">
                        Transaction ID:{" "}
                      </span>

                      {selectedOrder.bill?.transactionId ||
                        "N/A"}
                    </p>

                    <p>
                      <span className="text-gray-500">
                        Bill Date:{" "}
                      </span>

                      {formatDate(
                        selectedOrder.bill?.issuedAt
                      )}
                    </p>

                    <p>
                      <span className="text-gray-500">
                        Paid Date:{" "}
                      </span>

                      {formatDate(
                        selectedOrder.bill?.paidAt
                      )}
                    </p>
                  </div>
                </div>

                {/* Status Update */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    Update Order Status
                  </h3>

                  <select
                    value={selectedOrder.status}
                    disabled={
                      updatingId === selectedOrder.orderId
                    }
                    onChange={(e) =>
                      updateStatus(
                        selectedOrder.orderId,
                        e.target.value as OrderStatus
                      )
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 disabled:opacity-50"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {updatingId === selectedOrder.orderId && (
                    <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <Loader2
                        size={14}
                        className="animate-spin"
                      />
                      Updating order status...
                    </p>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end border-t border-gray-200 px-6 py-4">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
