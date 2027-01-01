import { apiClient } from '@/lib/api/client';
import type { Product } from '@/types/product';

/** Adjust the response normalizer here if the NestJS API wraps results in { data: [...] }. */
export async function getProducts(): Promise<Product[]> {
  const { data } = await apiClient.get('/products');
  const rows = Array.isArray(data) ? data : data?.data ?? data?.items ?? [];
  return rows as Product[];
}
