'use client';
import Image from 'next/image';
import { Plus, Star } from 'lucide-react';
import type { Product } from '@/types/product';
import { productCategoryName } from '@/types/product';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils/currency';
import { useCart } from '@/features/cart/hooks/use-cart';
export function ProductCard({product}:{product:Product}){
 const {addItem}=useCart(); const price=Number(product.price)||0;
 return <Card className="group overflow-hidden"><div className="relative aspect-[4/3] overflow-hidden bg-slate-100"><Image src={product.imageUrl||'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-600">{productCategoryName(product.category)}</span></div><div className="p-4"><h3 className="line-clamp-2 min-h-10 text-sm font-bold text-slate-900">{product.name}</h3><div className="mt-2 flex items-center gap-1 text-xs text-amber-500"><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><span className="ml-1 text-slate-400">4.8</span></div><div className="mt-4 flex items-center justify-between gap-2"><strong className="text-lg">{formatCurrency(price)}</strong><Button size="sm" onClick={()=>addItem({id:Number(product.id),productId:Number(product.id),name:product.name,category:productCategoryName(product.category),unitPrice:price,imageUrl:product.imageUrl||'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'})}><Plus size={15}/> Add</Button></div></div></Card>;
}
