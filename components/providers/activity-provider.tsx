"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { ActivityItem, TransactionKind, TransactionState } from "@/lib/arc/types";

type CreateActivityInput = {
  amount: string;
  assetLabel: string;
  description: string;
  fromChain?: string;
  kind: TransactionKind;
  title: string;
  toChain?: string;
};

type ActivityContextValue = {
  activities: ActivityItem[];
  createActivity: (input: CreateActivityInput, state: TransactionState) => string;
  updateActivity: (id: string, patch: Partial<ActivityItem>) => void;
};

const STORAGE_KEY = "liquira-activity";
const ActivityContext = createContext<ActivityContextValue | null>(null);

export function ActivityProvider({ children }: { children: React.ReactNode }) {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setActivities(JSON.parse(stored) as ActivityItem[]);
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  }, [activities, isHydrated]);

  const value = useMemo<ActivityContextValue>(
    () => ({
      activities,
      createActivity: (input, state) => {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        setActivities((current) => [
          {
            id,
            kind: input.kind,
            title: input.title,
            description: input.description,
            state,
            amount: input.amount,
            assetLabel: input.assetLabel,
            fromChain: input.fromChain,
            toChain: input.toChain,
            createdAt: now,
            updatedAt: now,
          },
          ...current,
        ]);

        return id;
      },
      updateActivity: (id, patch) => {
        setActivities((current) =>
          current.map((item) =>
            item.id === id
              ? {
                  ...item,
                  ...patch,
                  updatedAt: new Date().toISOString(),
                }
              : item,
          ),
        );
      },
    }),
    [activities],
  );

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>;
}

export function useActivity() {
  const context = useContext(ActivityContext);

  if (!context) {
    throw new Error("useActivity must be used inside ActivityProvider");
  }

  return context;
}
