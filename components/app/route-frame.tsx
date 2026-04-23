"use client";

import { usePathname } from "next/navigation";

export function RouteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="route-enter">
      {children}
    </div>
  );
}
