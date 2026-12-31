
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cardClass } from "./ui";

const tabs = [
  { name: "My Orders", href: "/orders" },
  { name: "Billing Details", href: "/orders/billing" },
  { name: "Payment History", href: "/orders/payments" },
];

export default function OrderTabs() {
  const pathname = usePathname();

  const activeTab =
    tabs.find((tab) => tab.href === pathname)?.href ??
    (pathname.startsWith("/orders/billing")
      ? "/orders/billing"
      : pathname.startsWith("/orders/payments")
        ? "/orders/payments"
        : "/orders");

  return (
    <nav
      aria-label="Order sections"
      className={`${cardClass} mb-6 flex gap-2 overflow-x-auto p-2`}
    >
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={activeTab === tab.href ? "page" : undefined}
          className={`whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold transition ${
            activeTab === tab.href
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white text-blue-600 hover:bg-blue-50"
          }`}
        >
          {tab.name}
        </Link>
      ))}
    </nav>
  );
}
