"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const WARMUP_ROUTES = [
  "/app/overview",
  "/app/treasury",
  "/app/move/bridge",
  "/app/move/swap",
  "/app/move/send",
  "/app/activity",
  "/app/settings",
] as const;

function delay(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function RouteWarmup() {
  const router = useRouter();

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    let cancelled = false;
    let idleHandle: number | null = null;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

    const warm = async () => {
      await delay(350);

      for (const href of WARMUP_ROUTES) {
        if (cancelled) {
          return;
        }

        try {
          router.prefetch(href);
          await fetch(href, {
            credentials: "same-origin",
            headers: {
              "x-liquira-warmup": "1",
            },
          });
        } catch {
          // Best-effort local route warmup only.
        }

        await delay(90);
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(() => {
        void warm();
      }, { timeout: 600 });
    } else {
      timeoutHandle = globalThis.setTimeout(() => {
        void warm();
      }, 300);
    }

    return () => {
      cancelled = true;

      if (typeof window.cancelIdleCallback === "function" && idleHandle !== null) {
        window.cancelIdleCallback(idleHandle);
      }

      if (timeoutHandle !== null) {
        globalThis.clearTimeout(timeoutHandle);
      }
    };
  }, [router]);

  return null;
}
