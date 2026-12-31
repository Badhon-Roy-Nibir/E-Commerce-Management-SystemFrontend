import type {
  Order,
  Invoice,
  Transaction,
} from "@/types/order";

export const orders: Order[] = [
  {
    id: "NS-10481",
    date: "2026-12-28",
    status: "Pending",
    items: [
      {
        name: "Roam Mini Bluetooth Speaker",
        quantity: 1,
        unitPrice: 79,
        icon: "speaker",
      },
    ],
  },
  {
    id: "NS-10480",
    date: "2026-12-27",
    status: "Processing",
    items: [
      {
        name: "Keys 68 Mechanical Keyboard",
        quantity: 2,
        unitPrice: 99,
        icon: "keyboard",
      },
    ],
  },
  {
    id: "NS-10479",
    date: "2026-12-24",
    status: "Shipped",
    items: [
      {
        name: "Studio Pro Wireless Headphones",
        quantity: 2,
        unitPrice: 139,
        icon: "headphones",
      },
    ],
  },
  {
    id: "NS-10478",
    date: "2026-12-17",
    status: "Delivered",
    items: [
      {
        name: "Pulse Series 5 Smartwatch",
        quantity: 1,
        unitPrice: 249,
        icon: "watch",
      },
    ],
  },
  {
    id: "NS-10477",
    date: "2026-12-07",
    status: "Cancelled",
    items: [
      {
        name: "Forma Ergonomic Office Chair",
        quantity: 1,
        unitPrice: 329,
        icon: "chair",
      },
    ],
  },
];

export const invoices: Invoice[] = [
  {
    id: "INV-10481",
    orderId: "NS-10481",
    date: "2026-12-28",
    amount: 79,
    status: "Pending",
  },
  {
    id: "INV-10480",
    orderId: "NS-10480",
    date: "2026-12-27",
    amount: 198,
    status: "Paid",
  },
  {
    id: "INV-10479",
    orderId: "NS-10479",
    date: "2026-12-24",
    amount: 278,
    status: "Paid",
  },
  {
    id: "INV-10478",
    orderId: "NS-10478",
    date: "2026-12-17",
    amount: 249,
    status: "Paid",
  },
  {
    id: "INV-10477",
    orderId: "NS-10477",
    date: "2026-12-07",
    amount: 329,
    status: "Refunded",
  },
];

export const transactions: Transaction[] = [
  {
    id: "TXN-58031",
    orderId: "NS-10481",
    date: "2026-12-28",
    amount: 79,
    status: "Pending",
    method: "Cash on delivery",
  },
  {
    id: "TXN-58030",
    orderId: "NS-10480",
    date: "2026-12-27",
    amount: 198,
    status: "Paid",
    method: "Demo card",
  },
  {
    id: "TXN-58029",
    orderId: "NS-10479",
    date: "2026-12-24",
    amount: 278,
    status: "Paid",
    method: "Demo card",
  },
  {
    id: "TXN-58028",
    orderId: "NS-10478",
    date: "2026-12-17",
    amount: 249,
    status: "Paid",
    method: "Demo mobile wallet",
  },
  {
    id: "TXN-58027",
    orderId: "NS-10477",
    date: "2026-12-07",
    amount: 329,
    status: "Refunded",
    method: "Demo card",
  },
  {
    id: "TXN-58026",
    orderId: null,
    date: "2026-12-04",
    amount: 109,
    status: "Failed",
    method: "Demo card",
  },
];
