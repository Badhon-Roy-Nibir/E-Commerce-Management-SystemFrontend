'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingCart, Zap, UserRound } from 'lucide-react';
import { useCart } from '@/features/cart/hooks/use-cart';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
const links=[['Home','/'],['Products','/#products'],['Categories','/#categories'],['My Cart','/cart'],['My Orders','/orders'],['My Profile','/profile']] as const;
export function SiteHeader(){
 const path=usePathname(); const {count}=useCart(); const [search,setSearch]=useState(''); const router=useRouter();
 function submit(e:React.FormEvent){e.preventDefault();router.push(`/products?q=${encodeURIComponent(search)}`)}
 return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"><form onSubmit={submit} className="order-3 flex w-full items-center gap-2 sm:order-1 sm:w-64"><Search className="absolute ml-3 h-4 w-4 text-slate-400"/><Input aria-label="Search products" placeholder="Search products..." className="pl-9" value={search} onChange={e=>setSearch(e.target.value)}/></form><Link href="/" className="order-1 flex items-center gap-2 text-2xl font-black tracking-tight sm:order-2"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white"><Zap size={22} fill="currentColor"/></span><span>Nova<span className="text-brand-600">Store</span></span></Link><div className="order-2 flex items-center gap-3 sm:order-3"><Link href="/login" className="hidden items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-600 md:flex"><UserRound size={19}/> Log in</Link><Link href="/register" className="hidden rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50 sm:block">Register</Link><Link href="/cart" aria-label={`Shopping cart with ${count} items`} className="relative rounded-xl p-2 text-slate-800 hover:bg-slate-100"><ShoppingCart size={23}/><span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">{count}</span></Link></div></div><nav className="border-t border-slate-100"><div className="mx-auto flex max-w-7xl items-center gap-7 overflow-x-auto px-4 sm:px-6 lg:px-8">{links.map(([label,href])=><Link key={label} href={href} className={`whitespace-nowrap border-b-2 py-3 text-sm font-semibold transition ${((href==='/'&&path==='/')||(href==='/cart'&&path==='/cart'))?'border-brand-600 text-brand-700':'border-transparent text-slate-600 hover:text-brand-600'}`}>{label}</Link>)}</div></nav></header>;
}
