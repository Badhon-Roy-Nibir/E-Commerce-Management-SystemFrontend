export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type PaymentStatus =
  | "Pending"
  | "Paid"
  | "Refunded"
  | "Failed";

export type ProductIcon =
  | "speaker"
  | "keyboard"
  | "headphones"
  | "watch"
  | "chair";

export interface OrderItem {
  name: string;
  quantity: number;
  unitPrice: number;
  icon: ProductIcon;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
}

export interface Invoice {
  id: string;
  orderId: string;
  date: string;
  amount: number;
  status: PaymentStatus;
}

export interface Transaction {
  id: string;
  orderId: string | null;
  date: string;
  amount: number;
  status: PaymentStatus;
  method: string;
}
