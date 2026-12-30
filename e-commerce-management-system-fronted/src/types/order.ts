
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

export type OrderItem = {
  name: string;
  quantity: number;
  unitPrice: number;
  icon: ProductIcon;
};

export type Order = {
  id: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
};

export type Invoice = {
  id: string;
  orderId: string;
  date: string;
  amount: number;
  status: PaymentStatus;
};

export type Transaction = {
  id: string;
  orderId: string | null;
  date: string;
  amount: number;
  status: PaymentStatus;
  method: string;
};
