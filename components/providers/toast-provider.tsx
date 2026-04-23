"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

import type { ToastPayload } from "@/lib/arc/types";
import { cn } from "@/lib/utils";

type ToastContextValue = {
  pushToast: (toast: ToastPayload) => void;
};

type ToastItem = ToastPayload & { id: string };

const ToastContext = createContext<ToastContextValue | null>(null);

const toneClasses: Record<NonNullable<ToastPayload["tone"]>, string> = {
  neutral: "border-white/10 bg-slate-950/90",
  info: "border-accent/30 bg-slate-950/95",
  success: "border-success/30 bg-slate-950/95",
  warning: "border-warning/30 bg-slate-950/95",
  danger: "border-danger/30 bg-slate-950/95",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((toast: ToastPayload) => {
    const id = toast.id ?? crypto.randomUUID();
    const nextToast = { ...toast, id };

    setToasts((current) => [...current, nextToast].slice(-4));

    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 5000);
  }, []);

  const value = useMemo(() => ({ pushToast }), [pushToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-3 px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto rounded-2xl border px-4 py-4 shadow-panel backdrop-blur",
              toneClasses[toast.tone],
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">{toast.title}</p>
                <p className="text-sm leading-6 text-white/72">{toast.description}</p>
                {toast.actionHref && toast.actionLabel ? (
                  <Link
                    className="inline-flex items-center text-sm font-medium text-accent transition hover:text-white"
                    href={toast.actionHref}
                    target="_blank"
                  >
                    {toast.actionLabel}
                  </Link>
                ) : null}
              </div>
              <button
                aria-label="Dismiss notification"
                className="rounded-full border border-white/10 p-2 text-white/60 transition hover:border-white/20 hover:text-white"
                onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToasts() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToasts must be used inside ToastProvider");
  }

  return context;
}
