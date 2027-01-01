import { ProductBrowser } from './product-browser';
import { getServerProducts } from '../services/server-product.service';
/** Async Server Component. Its server fetch can stream into the Suspense boundary. */
export async function FeaturedProductsSection() {
  const products = await getServerProducts();
  return <ProductBrowser products={products.slice(0, 12)} />;
}
