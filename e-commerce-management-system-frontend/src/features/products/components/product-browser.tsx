'use client';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductGrid } from './product-grid';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Product } from '@/types/product';
const PAGE_SIZE = 4;
export function ProductBrowser({ products }: { products: Product[] }) {
  const [query, setQuery] = useState(''); const [page, setPage] = useState(1);
  const debouncedQuery = useDebouncedValue(query, 350);
  const filtered = useMemo(() => products.filter(p => `${p.name} ${typeof p.category === 'string' ? p.category : p.category?.name ?? ''}`.toLowerCase().includes(debouncedQuery.trim().toLowerCase())), [products, debouncedQuery]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)); const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  return <div><label className="mb-5 flex max-w-md items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-400 focus-within:border-brand-500"><Search size={17}/><input value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Filter featured products..." className="w-full bg-transparent text-sm text-slate-900 outline-none" aria-label="Filter featured products" /></label>
    {visible.length ? <ProductGrid products={visible}/> : <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No products match “{debouncedQuery}”. Try another search.</p>}
    {pageCount > 1 && <div className="mt-6 flex items-center justify-center gap-3"><button type="button" onClick={() => setPage(p => Math.max(1,p-1))} disabled={currentPage===1} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-40">Previous</button><span className="text-sm text-slate-500">Page {currentPage} of {pageCount}</span><button type="button" onClick={() => setPage(p => Math.min(pageCount,p+1))} disabled={currentPage===pageCount} className="rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-40">Next</button></div>}
  </div>;
}
