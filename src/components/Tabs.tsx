"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

/** Tabs that also work with the arrow, Home and End keys. */
export default function Tabs({ label, tabs, className = "" }: { label: string; className?: string; tabs: { name: string; content: ReactNode }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = tabs.length - 1;
    const next = { ArrowRight: open + 1, ArrowDown: open + 1, ArrowLeft: open - 1, ArrowUp: open - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = next < 0 ? last : next > last ? 0 : next;
    setOpen(target);
    document.getElementById(`${id}-tab-${target}`)?.focus();
  }

  return (
    <div className={`tabs ${className}`}>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button key={tab.name} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel`} aria-selected={i === open} tabIndex={i === open ? 0 : -1} onClick={() => setOpen(i)}>{tab.name}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${open}`} key={open}>{tabs[open].content}</div>
    </div>
  );
}
