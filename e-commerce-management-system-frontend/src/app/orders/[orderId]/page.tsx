
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  CalendarDays,
  Truck,
  CheckCircle,
  XCircle,
  Receipt,
} from "lucide-react";

type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

interface OrderItem {
  orderItemId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

interface Order {
  orderId: number;
  orderDate: string;
  status: OrderStatus;
  shippingAddress: string;
  items: OrderItem[];
  subTotal: number;
  shippingFee: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  provider: string;
  providerReference: string;
  paidAt: string | null;
}

const orders: Order[] = [
  {
    orderId: 1001,
    orderDate: "2026-12-20",
    status: "Delivered",
    shippingAddress: "House 12, Road 5, Dhanmondi, Dhaka, Bangladesh",
    items: [
      {
        orderItemId: 1,
        productName: "Wireless Headphones",
        quantity: 2,
        unitPrice: 2500,
        lineTotal: 5000,
      },
      {
        orderItemId: 2,
        productName: "Smart Watch",
        quantity: 1,
        unitPrice: 2000,
        lineTotal: 2000,
      },
    ],
    subTotal: 7000,
    shippingFee: 100,
    tax: 0,
    discount: 500,
    total: 6600,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Paid",
    provider: "Cash",
    providerReference: "COD-1001",
    paidAt: "2026-12-22",
  },
  {
    orderId: 1002,
    orderDate: "2026-12-22",
    status: "Processing",
    shippingAddress: "House 25, Uttara, Dhaka, Bangladesh",
    items: [
      {
        orderItemId: 3,
        productName: "Smart Watch",
        quantity: 1,
        unitPrice: 4500,
        lineTotal: 4500,
      },
    ],
    subTotal: 4500,
    shippingFee: 100,
    tax: 0,
    discount: 200,
    total: 4400,
    paymentMethod: "Mobile Banking",
    paymentStatus: "Paid",
    provider: "bKash",
    providerReference: "BK-1002",
    paidAt: "2026-12-22",
  },
  {
    orderId: 1003,
    orderDate: "2026-12-23",
    status: "Pending",
    shippingAddress: "Mirpur 10, Dhaka, Bangladesh",
    items: [
      {
        orderItemId: 4,
        productName: "Wireless Headphones",
        quantity: 1,
        unitPrice: 2500,
        lineTotal: 2500,
      },
    ],
    subTotal: 2500,
    shippingFee: 100,
    tax: 0,
    discount: 0,
    total: 2600,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    provider: "Cash",
    providerReference: "COD-1003",
    paidAt: null,
  },
  {
    orderId: 1004,
    orderDate: "2026-12-24",
    status: "Shipped",
    shippingAddress: "Bashundhara R/A, Dhaka, Bangladesh",
    items: [
      {
        orderItemId: 5,
        productName: "Laptop",
        quantity: 1,
        unitPrice: 8500,
        lineTotal: 8500,
      },
    ],
    subTotal: 8500,
    shippingFee: 100,
    tax: 0,
    discount: 500,
    total: 8100,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    provider: "Card",
    providerReference: "CARD-1004",
    paidAt: "2026-12-24",
  },
  {
    orderId: 1005,
    orderDate: "2026-12-25",
    status: "Cancelled",
    shippingAddress: "Banani, Dhaka, Bangladesh",
    items: [
      {
        orderItemId: 6,
        productName: "Bluetooth Speaker",
        quantity: 1,
        unitPrice: 3000,
        lineTotal: 3000,
      },
    ],
    subTotal: 3000,
    shippingFee: 100,
    tax: 0,
    discount: 0,
    total: 3100,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Cancelled",
    provider: "Cash",
    providerReference: "COD-1005",
    paidAt: null,
  },
];

function getStatusStyle(status: OrderStatus) {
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

export default function OrderDetailsPage() {
  const params = useParams<{ orderId: string }>();
  const orderId = Number(params.orderId);

  const order = orders.find((item) => item.orderId === orderId);

  if (!order) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-8 text-center shadow-sm">
          <Package className="mx-auto mb-4 h-12 w-12 text-gray-400" />

          <h1 className="text-2xl font-bold text-gray-800">
            Order Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            We could not find an order with ID #{params.orderId}.
          </p>

          <Link
            href="/orders"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            <ArrowLeft size={18} />
            Back to Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <Link
          href="/orders"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Order History
        </Link>

        {/* Order Header */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-gray-500">Order Details</p>

              <h1 className="mt-1 text-2xl font-bold text-gray-800">
                Order #{order.orderId}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays size={16} />
                Ordered on {order.orderDate}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                order.status
              )}`}
            >
              {order.status}
            </span>
          </div>
        </div>

        {/* Order Items */}
        <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-800">
            <Package size={21} />
            Ordered Products
          </h2>

          <div className="space-y-4">
            {order.items.map((item) => (
              <div
                key={item.orderItemId}
                className="flex flex-col justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {item.productName}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Quantity: {item.quantity} × ৳
                    {item.unitPrice.toLocaleString()}
                  </p>
                </div>

                <p className="font-semibold text-gray-800">
                  ৳{item.lineTotal.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Shipping Address */}
          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
              <MapPin size={21} />
              Shipping Address
            </h2>

            <p className="leading-7 text-gray-600">
              {order.shippingAddress}
            </p>
          </section>

          {/* Payment Details */}
          <section className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
              <CreditCard size={21} />
              Payment Details
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-medium text-gray-800">
                  {order.paymentMethod}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Payment Status</span>
                <span className="font-medium text-gray-800">
                  {order.paymentStatus}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Provider</span>
                <span className="font-medium text-gray-800">
                  {order.provider}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Reference</span>
                <span className="font-medium text-gray-800">
                  {order.providerReference}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">Paid At</span>
                <span className="font-medium text-gray-800">
                  {order.paidAt ?? "Not paid yet"}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Bill Summary */}
        <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-800">
            <Receipt size={21} />
            Bill Summary
          </h2>

          <div className="ml-auto max-w-md space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>৳{order.subTotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Shipping Fee</span>
              <span>৳{order.shippingFee.toLocaleString()}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Tax</span>
              <span>৳{order.tax.toLocaleString()}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Discount</span>
              <span className="text-green-600">
                -৳{order.discount.toLocaleString()}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>৳{order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Order Status Message */}
        <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            {order.status === "Cancelled" ? (
              <XCircle className="h-7 w-7 text-red-500" />
            ) : order.status === "Delivered" ? (
              <CheckCircle className="h-7 w-7 text-green-600" />
            ) : (
              <Truck className="h-7 w-7 text-blue-600" />
            )}

            <div>
              <h3 className="font-semibold text-gray-800">
                {order.status === "Delivered"
                  ? "Your order has been delivered."
                  : order.status === "Cancelled"
                  ? "This order has been cancelled."
                  : "Your order is being processed."}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Current order status: {order.status}
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
