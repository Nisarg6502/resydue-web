"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { id: string; market: string; name: string; count: number; panel: ReactNode };

/** Switches between the three catalogues. All panels stay in the HTML; only one is shown. */
export function CatalogueTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(tabs[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label="Choose a catalogue" className="mt-10 grid grid-cols-3 gap-1.5 rounded-[var(--radius-cell)] bg-linen p-1.5 ring-1 ring-inset ring-ink/10 sm:mt-14">
        {tabs.map((t, i) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded-[calc(var(--radius-cell)-0.375rem)] px-2 py-3 text-center transition-colors duration-200 sm:px-5 sm:py-4 ${
                on ? "bg-ink text-linen" : "text-ink hover:bg-sand/60"
              }`}
            >
              <span className={`block text-[0.68rem] font-semibold uppercase tracking-[0.08em] ${on ? "text-gold" : "text-ink/55"}`}>{t.market}</span>
              <span className="mt-0.5 block text-[0.98rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[1.25rem]">{t.name}</span>
              <span className={`mt-0.5 block text-[0.75rem] tnum ${on ? "text-linen/70" : "text-ink/55"}`}>{t.count} items</span>
            </button>
          );
        })}
      </div>

      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={t.id !== active} className="mt-10 sm:mt-14">
          {t.panel}
        </div>
      ))}
    </>
  );
}
