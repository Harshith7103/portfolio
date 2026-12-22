"use client";

import { createContext, useContext, useState } from "react";
import { flushSync } from "react-dom";

const FilterContext = createContext<{ filter: string | null; setFilter: (tag: string | null) => void } | null>(null);

// Shares the selected technology between the skill cards and the project grid.
export function WorkFilterProvider({ children }: { children: React.ReactNode }) {
  const [filter, setValue] = useState<string | null>(null);

  const setFilter = (tag: string | null) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition) setValue(tag);
    else document.startViewTransition(() => flushSync(() => setValue(tag)));
  };

  return <FilterContext value={{ filter, setFilter }}>{children}</FilterContext>;
}

export function useWorkFilter() {
  const value = useContext(FilterContext);
  if (!value) throw new Error("useWorkFilter must be used inside WorkFilterProvider");
  return value;
}
