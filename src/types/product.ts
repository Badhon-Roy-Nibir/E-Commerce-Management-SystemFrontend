export type Product = {
  id: number;
  name: string;
  description?: string | null;
  price: number | string;
  category: string | { id?: number; name: string };
  imageUrl?: string | null;
  stock?: number;
  isActive?: boolean;
};
export function productCategoryName(category: Product['category']): string {
  return typeof category === 'string' ? category : category?.name ?? 'General';
}
