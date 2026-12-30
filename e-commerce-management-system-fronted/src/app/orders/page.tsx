
"use client";

import { useState } from "react";





import { formatDate, formatMoney } from "@/lib/order-utils";

import type { OrderStatus } from "@/types/order";
import { orders } from "@/data/orders";
import OrdersShell from "@/custome_component/orders/OrdersShell";
import Icon from "@/custome_component/orders/Icon";
import { cardClass, fieldClass, SectionHeader, StatCard, StatusBadge, ViewButton } from "@/custome_component/orders/ui";

const statuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const activeStatuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
];

export default function MyOrdersPage() {
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("All");
  const [openId, setOpenId] = useState("");

  const search = keyword.trim().toLowerCase();

  const visible = orders.filter(
    (order) =>
      (status === "All" || order.status === status) &&
      (order.id.toLowerCase().includes(search) ||
        order.items.some((item) =>
          item.name.toLowerCase().includes(search)
        ))
  );

  return (
    <OrdersShell
      title="My Orders"
      subtitle="Review orders, check delivery progress, and find billing documents."
    >
      {/* Order statistics */}
      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <StatCard
          icon="bag"
          label="Total orders"
          value={orders.length}
        />

        <StatCard
          icon="truck"
          label="Active orders"
          value={
            orders.filter((o) =>
              activeStatuses.includes(o.status)
            ).length
          }
        />

        <StatCard
          icon="check"
          label="Delivered"
          value={
            orders.filter(
              (o) => o.status === "Delivered"
            ).length
          }
        />
      </div>

      {/* Order history */}
      <section className={`${cardClass} p-4`}>
        <SectionHeader
          icon="clock"
          title="Order history"
          badge="Sample data"
        />

        {/* Search and filter */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex-1 text-xs font-semibold">
            Search orders

            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Order number or product name"
              className={`${fieldClass} mt-1 font-normal`}
            />
          </label>

          <label className="text-xs font-semibold sm:w-40">
            Order status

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
        </div>

        <p
          aria-live="polite"
          className="my-2 text-xs text-gray-500"
        >
          {visible.length}{" "}
          {visible.length === 1 ? "order" : "orders"}
        </p>

        {/* Empty result */}
        {visible.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500">
            No orders match your search.
          </p>
        )}

        {/* Orders list */}
        <ul className="space-y-2">
          {visible.map((order) => {
            const count = order.items.reduce(
              (sum, item) => sum + item.quantity,
              0
            );

            const total = order.items.reduce(
              (sum, item) =>
                sum + item.quantity * item.unitPrice,
              0
            );

            return (
              <li
                key={order.id}
                className="overflow-hidden rounded-xl border border-gray-200"
              >
                {/* Order header */}
                <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-3 py-2">
                  <div>
                    <h3 className="text-sm font-bold">
                      #{order.id}
                    </h3>

                    <p className="text-xs text-gray-500">
                      {formatDate(order.date)}
                    </p>
                  </div>

                  <StatusBadge status={order.status} />
                </div>

              
                <div className="flex flex-wrap items-center gap-3 p-3">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-gray-100 text-slate-700">
                    <Icon
                      name={order.items[0].icon}
                      className="h-7 w-7"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">
                      {order.items[0].name}

                      {order.items.length > 1 &&
                        ` + ${order.items.length - 1} more`}
                    </p>

                    <p className="text-xs text-gray-500">
                      {count}{" "}
                      {count === 1 ? "item" : "items"} ·{" "}
                      {formatMoney(total)}
                    </p>
                  </div>

                  <ViewButton
                    open={openId === order.id}
                    onClick={() =>
                      setOpenId(
                        openId === order.id ? "" : order.id
                      )
                    }
                  >
                    View order
                  </ViewButton>
                </div>

               
                {openId === order.id && (
                  <ul className="border-t border-gray-200 px-3 py-2 text-sm">
                    {order.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex justify-between gap-3 py-1"
                      >
                        <span>
                          {item.name}: {item.quantity} ×{" "}
                          {formatMoney(item.unitPrice)}
                        </span>

                        <span className="font-semibold">
                          {formatMoney(
                            item.quantity * item.unitPrice
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </OrdersShell>
  );
}
