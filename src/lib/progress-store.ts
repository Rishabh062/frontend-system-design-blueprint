"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  /** Finished lessons, keyed by "module/lesson". */
  completed: Record<string, true>;
  /** The last lesson the learner opened, as a URL. */
  lastHref: string | null;
  /** True once saved progress has been read from localStorage. */
  hydrated: boolean;
  markComplete: (key: string) => void;
  setLastHref: (href: string) => void;
  reset: () => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      completed: {},
      lastHref: null,
      hydrated: false,
      markComplete: (key) => set((s) => ({ completed: { ...s.completed, [key]: true } })),
      setLastHref: (href) => set({ lastHref: href }),
      reset: () => set({ completed: {}, lastHref: null }),
    }),
    {
      name: "fsd-course-progress",
      version: 1,
      // Read storage after mount so server and client HTML match.
      skipHydration: true,
      partialize: ({ completed, lastHref }) => ({ completed, lastHref }),
      onRehydrateStorage: () => () => useProgress.setState({ hydrated: true }),
    },
  ),
);
