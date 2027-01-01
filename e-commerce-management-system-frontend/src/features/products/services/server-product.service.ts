import { featuredProducts } from '@/features/products/data/featured-products';
import type { Product } from '@/types/product';

/** Server-only product loader. Uses demo records only when no server API URL is configured. */
export async function getServerProducts(): Promise<Product[]> {
  const baseUrl = process.env.PRODUCTS_API_URL;
  if (!baseUrl) return featuredProducts;
  const response = await fetch(`${baseUrl.replace(/\/$/, '')}/products`, { next: { revalidate: 3600 } });
  if (!response.ok) throw new Error(`Product API returned ${response.status}`);
  const payload: unknown = await response.json();
  const rows: Product[] = Array.isArray(payload)
    ? payload as Product[]
    : (payload as { data?: Product[]; items?: Product[] } | null)?.data
      ?? (payload as { items?: Product[] } | null)?.items
      ?? [];
  return rows;
}
