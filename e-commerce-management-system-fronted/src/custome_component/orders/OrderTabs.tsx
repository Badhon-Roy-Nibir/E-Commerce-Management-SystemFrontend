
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

  const active =
    tabs.slice(1).find((tab) =>
      pathname.startsWith(tab.href)
    )?.href ?? "/orders";

  return (
    <nav
      aria-label="Order sections"
      className={`${cardClass} mb-5 flex gap-1 overflow-x-auto p-1.5`}
    >
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={active === tab.href ? "page" : undefined}
          className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold ${
            active === tab.href
              ? "bg-blue-600 text-white"
              : "text-blue-600 hover:bg-blue-100"
          }`}
        >
          {tab.name}
        </Link>
      ))}
    </nav>
  );
}
