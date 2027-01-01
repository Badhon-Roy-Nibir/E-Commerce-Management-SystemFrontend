export type CartLine = {
  id: number;
  productId: number;
  name: string;
  category: string;
  unitPrice: number;
  imageUrl: string;
  quantity: number;
};
export type CartState = { items: CartLine[] };
