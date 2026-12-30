
"use client";

import { useState } from "react";





import { formatDate, formatMoney } from "@/lib/order-utils";

import type { PaymentStatus } from "@/types/order";
import { invoices, orders } from "@/data/orders";
import OrdersShell from "@/custome_component/orders/OrdersShell";
import { cardClass, SectionHeader, StatCard, StatusBadge, ViewButton } from "@/custome_component/orders/ui";

export default function BillingPage() {
  const [openId, setOpenId] = useState("");

  const totalOf = (status: PaymentStatus) =>
    invoices
      .filter((invoice) => invoice.status === status)
      .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <OrdersShell
      title="Billing Details"
      subtitle="View and print sample invoices for your orders."
    >
      {/* Invoice statistics */}
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <StatCard
          icon="invoice"
          label="Invoices"
          value={invoices.length}
        />

        <StatCard
          icon="check"
          label="Paid total"
          value={formatMoney(totalOf("Paid"))}
        />

        <StatCard
          icon="clock"
          label="Pending total"
          value={formatMoney(totalOf("Pending"))}
        />
      </div>

      <div className="grid items-start gap-4 md:grid-cols-[1fr_15rem]">
        {/* Invoice list */}
        <section className={`${cardClass} p-4`}>
          <SectionHeader
            icon="invoice"
            title="Invoices"
            badge="Sample documents"
          />

          <ul className="divide-y divide-gray-200">
            {invoices.map((invoice) => (
              <li
                key={invoice.id}
                className={`flex flex-wrap items-center justify-end gap-3 py-2 ${
                  openId && openId !== invoice.id
                    ? "print:hidden"
                    : ""
                }`}
              >
                <div className="mr-auto">
                  <p className="text-sm font-bold">
                    {invoice.id}
                  </p>

                  <p className="text-xs text-gray-500">
                    {invoice.orderId} ·{" "}
                    {formatDate(invoice.date)}
                  </p>
                </div>

                <span className="text-sm font-bold">
                  {formatMoney(invoice.amount)}
                </span>

                <StatusBadge status={invoice.status} />

                <ViewButton
                  open={openId === invoice.id}
                  onClick={() =>
                    setOpenId(
                      openId === invoice.id ? "" : invoice.id
                    )
                  }
                >
                  View invoice
                </ViewButton>

                {/* Expanded invoice */}
                {openId === invoice.id && (
                  <div className="w-full rounded-lg bg-gray-50 p-3 text-sm">
                    {orders
                      .find(
                        (order) => order.id === invoice.orderId
                      )
                      ?.items.map((item) => (
                        <p key={item.name}>
                          {item.name}: {item.quantity} ×{" "}
                          {formatMoney(item.unitPrice)}
                        </p>
                      ))}

                    <p className="mt-2 font-bold">
                      Total: {formatMoney(invoice.amount)}
                    </p>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="mt-2 font-semibold text-blue-600 underline print:hidden"
                    >
                      Print invoice
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Invoice information */}
        <aside className={`${cardClass} p-4 print:hidden`}>
          <SectionHeader
            icon="shield"
            title="About these invoices"
          />

          <p className="text-xs leading-5 text-gray-600">
            Invoices are sample documents for this prototype.
            They do not represent actual charges or tax records.
          </p>
        </aside>
      </div>
    </OrdersShell>
  );
}
