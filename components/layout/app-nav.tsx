"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { APP_NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

export function AppNav() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    for (const item of APP_NAV) {
      router.prefetch(item.href);
    }
  }, [router]);

  return (
    <div className="space-y-3">
      <p className="px-3 text-[0.68rem] uppercase tracking-[0.24em] text-muted/60">Workspace</p>
      <nav className="space-y-1.5">
      {APP_NAV.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            className={cn(
              "group flex items-center gap-3 rounded-[18px] px-3.5 py-3 text-[0.95rem] transition duration-200",
              active
                ? "border border-line/10 bg-white/[0.065] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                : "border border-transparent text-muted/86 hover:border-line/8 hover:bg-white/[0.035] hover:text-ink",
            )}
            href={item.href}
          >
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-[14px] border transition duration-200",
                active ? "border-line/12 bg-white/[0.06] text-ink" : "border-line/8 bg-white/[0.03] text-muted/78",
              )}
            >
              <Icon className="h-4 w-4 transition duration-200 group-hover:translate-x-[1px]" />
            </div>
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
      </nav>
    </div>
  );
}
