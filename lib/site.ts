import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowRightLeft,
  Landmark,
  LayoutDashboard,
  Repeat,
  Send,
  Settings,
} from "lucide-react";

export type AppNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const APP_NAV: AppNavItem[] = [
  { href: "/app/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/app/treasury", label: "Treasury", icon: Landmark },
  { href: "/app/move/bridge", label: "Bridge", icon: ArrowRightLeft },
  { href: "/app/move/swap", label: "Swap", icon: Repeat },
  { href: "/app/move/send", label: "Send", icon: Send },
  { href: "/app/activity", label: "Activity", icon: Activity },
  { href: "/app/settings", label: "Settings", icon: Settings },
];
