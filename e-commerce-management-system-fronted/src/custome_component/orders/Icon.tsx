
import type { ReactNode } from "react";
import type { ProductIcon } from "@/types/order";

export type IconName =
  | ProductIcon
  | "bag"
  | "truck"
  | "check"
  | "clock"
  | "invoice"
  | "card"
  | "shield";

const paths: Record<IconName, ReactNode> = {
  bag: <path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" />,
  truck: <path d="M3 6h11v10H3V6Zm11 4h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  check: <path d="m5 12 5 5 9-10" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3 2" />,
  invoice: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h3" />,
  card: <path d="M3 6h18v12H3V6Zm0 4h18M7 15h3" />,
  shield: <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4" />,

  speaker: <path d="M7 3h10v18H7V3Zm5 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0-10h.01" />,
  keyboard: <path d="M3 7h18v10H3V7Zm4 3h.01M11 10h.01M15 10h.01M18 10h.01M8 14h8" />,
  headphones: <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h4v6H5l-1-1v-5Zm16 0h-4v6h3l1-1v-5Z" />,
  watch: <path d="M7 7h10v10H7V7Zm2 0 1-4h4l1 4m0 10-1 4h-4l-1-4m3-7v2h2" />,
  chair: <path d="M8 3h8l-1 9H9L8 3Zm-2 9h12v3H6v-3Zm6 3v4m-5 2 5-2 5 2" />,
};

export default function Icon({name,className = "h-5 w-5",}: 
  {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
