
import type { ReactNode } from "react";
import type {
  OrderStatus,
  PaymentStatus,
} from "@/types/order";
import Icon, { IconName } from "./Icon";



export const cardClass =
  "rounded-xl border border-gray-200 bg-white shadow-sm";

export const fieldClass =
  "h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600";

const tones = {
  yellow: "bg-amber-100 text-amber-800",
  blue: "bg-blue-100 text-blue-800",
  green: "bg-green-100 text-green-800",
  gray: "bg-gray-200 text-gray-700",
};

const statusTone: Record<
  OrderStatus | PaymentStatus,
  keyof typeof tones
> = {
  Pending: "yellow",
  Processing: "blue",
  Shipped: "blue",
  Delivered: "green",
  Paid: "green",
  Cancelled: "gray",
  Refunded: "gray",
  Failed: "yellow",
};

export function Badge({children,tone = "gray",}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function StatusBadge({status,}: {
  status: OrderStatus | PaymentStatus;
}) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}

export function IconBox({ name }: { name: IconName }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600">
      <Icon name={name} />
    </span>
  );
}

export function StatCard({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className={`${cardClass} flex items-center gap-3 p-4`}>
      <IconBox name={icon} />
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </div>
  );
}

export function SectionHeader({
  icon,
  title,
  badge,
}: {
  icon: IconName;
  title: string;
  badge?: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <IconBox name={icon} />
        <h2 className="text-lg font-bold">{title}</h2>
      </div>

      {badge && <Badge>{badge}</Badge>}
    </div>
  );
}

export function ViewButton({
  open,
  onClick,
  children,
}: {
  open: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-100"
    >
      {open ? "Hide" : children}
      <span aria-hidden="true">{open ? "↑" : "→"}</span>
    </button>
  );
}
