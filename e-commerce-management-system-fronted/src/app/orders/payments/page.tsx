
"use client";

import { useState } from "react";





import { formatDate, formatMoney } from "@/lib/order-utils";

import type { PaymentStatus } from "@/types/order";
import { transactions } from "@/data/orders";
import OrdersShell from "@/custome_component/orders/OrdersShell";
import { cardClass, fieldClass, IconBox, SectionHeader, StatusBadge, ViewButton } from "@/custome_component/orders/ui";

const statuses: PaymentStatus[] = [
  "Pending",
  "Paid",
  "Refunded",
  "Failed",
];

export default function PaymentHistoryPage() {
  const [status, setStatus] = useState("All");
  const [openId, setOpenId] = useState("");

  const visible = transactions.filter(
    (transaction) =>
      status === "All" || transaction.status === status
  );

  return (
    <OrdersShell
      title="Payment History"
      subtitle="Review simulated payments, attempts, and refunds."
    >
      <section className={`${cardClass} p-4`}>
        <SectionHeader
          icon="card"
          title="Transactions"
          badge="Demo activity"
        />

        {/* Payment filter */}
        <label className="mb-2 block text-xs font-semibold sm:w-52">
          Payment status

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${fieldClass} mt-1 font-normal`}
          >
            <option value="All">All statuses</option>

            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        {visible.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">
            No transactions with this status.
          </p>
        )}

        {/* Transaction list */}
        <ul className="divide-y divide-gray-200">
          {visible.map((transaction) => (
            <li
              key={transaction.id}
              className="flex flex-wrap items-center justify-end gap-3 py-2"
            >
              <div className="mr-auto flex items-center gap-3">
                <IconBox name="card" />

                <div>
                  <p className="text-sm font-bold">
                    {transaction.id}
                  </p>

                  <p className="text-xs text-gray-500">
                    {formatDate(transaction.date)} ·{" "}
                    {transaction.orderId ?? "No order placed"}
                  </p>
                </div>
              </div>

              <span className="text-sm font-bold">
                {formatMoney(transaction.amount)}
              </span>

              <StatusBadge status={transaction.status} />

              <ViewButton
                open={openId === transaction.id}
                onClick={() =>
                  setOpenId(
                    openId === transaction.id
                      ? ""
                      : transaction.id
                  )
                }
              >
                View transaction
              </ViewButton>

              {/* Expanded transaction details */}
              {openId === transaction.id && (
                <p className="w-full rounded-lg bg-gray-50 p-3 text-sm">
                  Payment method: {transaction.method} · Order:{" "}
                  {transaction.orderId ?? "No order placed"}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </OrdersShell>
  );
}
