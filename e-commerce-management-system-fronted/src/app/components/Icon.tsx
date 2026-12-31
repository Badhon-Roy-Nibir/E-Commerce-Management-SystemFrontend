import {
  ShoppingBag,
  Truck,
  Check,
  Clock3,
  ReceiptText,
  CreditCard,
  ShieldCheck,
  Speaker,
  Keyboard,
  Headphones,
  Watch,
  Armchair,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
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

const icons: Record<IconName, LucideIcon> = {
  bag: ShoppingBag,
  truck: Truck,
  check: Check,
  clock: Clock3,
  invoice: ReceiptText,
  card: CreditCard,
  shield: ShieldCheck,
  speaker: Speaker,
  keyboard: Keyboard,
  headphones: Headphones,
  watch: Watch,
  chair: Armchair,
};

interface IconProps {
  name: IconName;
  className?: string;
}

export default function Icon({
  name,
  className = "h-5 w-5",
}: IconProps) {
  const LucideIcon = icons[name];

  return <LucideIcon className={className} aria-hidden="true" />;
}
