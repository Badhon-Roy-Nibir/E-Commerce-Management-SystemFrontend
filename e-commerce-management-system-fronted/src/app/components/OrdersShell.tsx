
import type { ReactNode } from "react";

import OrderTabs from "./OrderTabs";

interface OrdersShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function OrdersShell({
  title,
  subtitle,
  children,
}: OrdersShellProps) {
  return (
    <main className="min-h-screen bg-gray-50 py-10 text-gray-900">
      <div className="mx-auto max-w-7xl px-4">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {title}
          </h1>

          <p className="mt-2 text-gray-500">
            {subtitle}
          </p>
        </div>

        <OrderTabs />

        {children}

      </div>
    </main>
  );
}
