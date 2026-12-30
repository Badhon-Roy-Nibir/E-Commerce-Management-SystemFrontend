
import type { ReactNode } from "react";

import OrderTabs from "./OrderTabs";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function OrdersShell({
  title,
  subtitle,
  children,
}: Props) {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight">
          {title}
        </h1>

        <p className="mb-5 mt-1 text-sm text-gray-600">
          {subtitle}
        </p>

        <OrderTabs />

        {children}
      </div>
    </main>
  );
}
