import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'secondary'|'ghost'|'outline'; size?: 'sm'|'md'|'lg' };
export function Button({className,variant='primary',size='md',...props}:Props) {
 const variants={primary:'bg-brand-600 text-white hover:bg-brand-700 shadow-sm',secondary:'bg-slate-100 text-slate-900 hover:bg-slate-200',ghost:'bg-transparent text-slate-600 hover:bg-slate-100',outline:'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'};
 const sizes={sm:'h-9 px-3 text-sm',md:'h-11 px-4 text-sm',lg:'h-12 px-5 text-base'};
 return <button className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50',variants[variant],sizes[size],className)} {...props}/>;
}
