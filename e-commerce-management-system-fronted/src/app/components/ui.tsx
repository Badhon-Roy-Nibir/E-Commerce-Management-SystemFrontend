
import type { ReactNode } from "react";

import type {
  OrderStatus,
  PaymentStatus,
} from "@/types/order";

import Icon, { IconName } from "./Icon";

export const cardClass =
  "rounded-xl border border-gray-200 bg-white shadow-sm";

export const fieldClass =
  "h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const tones = {
  yellow: "bg-yellow-100 text-yellow-800",
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  green: "bg-green-100 text-green-700",
  red: "bg-red-100 text-red-700",
  gray: "bg-gray-100 text-gray-700",
};

const statusTone: Record<
  OrderStatus | PaymentStatus,
  keyof typeof tones
> = {
  Pending: "yellow",
  Processing: "blue",
  Shipped: "purple",
  Delivered: "green",
  Paid: "green",
  Cancelled: "red",
  Refunded: "gray",
  Failed: "red",
};

interface BadgeProps {
  children: ReactNode;
  tone?: keyof typeof tones;
}

export function Badge({
  children,
  tone = "gray",
}: BadgeProps) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

interface StatusBadgeProps {
  status: OrderStatus | PaymentStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}

interface IconBoxProps {
  name: IconName;
}

export function IconBox({ name }: IconBoxProps) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
      <Icon name={name} />
    </div>
  );
}

interface StatCardProps {
  icon: IconName;
  label: string;
  value: ReactNode;
}

export function StatCard({
  icon,
  label,
  value,
}: StatCardProps) {
  return (
    <div className={`${cardClass} p-5 transition hover:shadow-md`}>
      <div className="mb-3 flex items-center gap-3">
        <IconBox name={icon} />

        <p className="text-sm font-medium text-gray-500">
          {label}
        </p>
      </div>

      <h2 className="text-2xl font-bold text-gray-900">
        {value}
      </h2>
    </div>
  );
}

interface SectionHeaderProps {
  icon: IconName;
  title: string;
  badge?: string;
}

export function SectionHeader({
  icon,
  title,
  badge,
}: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <IconBox name={icon} />

        <h2 className="text-xl font-semibold text-gray-900">
          {title}
        </h2>
      </div>

      {badge && <Badge>{badge}</Badge>}
    </div>
  );
}

interface ViewButtonProps {
  open: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function ViewButton({
  open,
  onClick,
  children,
}: ViewButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
    >
      {open ? "Hide" : children}

      <span aria-hidden="true">
        {open ? "↑" : "→"}
      </span>
    </button>
  );
}
