"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type WorkTab = {
  /** Ключ вкладки; потрапляє в адресу (`#concept`), щоб повернення з кейсу відкрило ту саму вкладку. */
  value: string;
  title: string;
  description: string;
  content: ReactNode;
};

/** Вкладки груп робіт на `/work`: ряд назв над лінією `line`, активна `accent` з рискою; під нею опис і картки. */
export function WorkTabs({ tabs }: { tabs: WorkTab[] }) {
  const [selected, setSelected] = useState(tabs[0]?.value);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const values = tabs.map((tab) => tab.value).join(" ");

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    // Після першого кадру: розмітка із сервера завжди відкрита на першій вкладці.
    const frame = requestAnimationFrame(() => {
      if (values.split(" ").includes(hash)) setSelected(hash);
    });
    return () => cancelAnimationFrame(frame);
  }, [values]);

  function select(value: string) {
    setSelected(value);
    window.history.replaceState(window.history.state, "", `#${value}`);
  }

  function onKeyDown(event: KeyboardEvent, index: number) {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(tabs[next].value);
    buttons.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Work" className="flex flex-wrap gap-x-8 border-b border-line">
        {tabs.map((tab, index) => {
          const active = tab.value === selected;
          return (
            <button
              key={tab.value}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${tab.value}`}
              aria-selected={active}
              aria-controls={`${id}-panel-${tab.value}`}
              tabIndex={active ? 0 : -1}
              onClick={() => select(tab.value)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`-mb-px cursor-pointer border-b-2 pb-3 font-display text-about-lead font-medium leading-text tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                active ? "border-accent text-accent" : "border-transparent text-text hover:text-accent active:text-accent"
              }`}
            >
              {tab.title}
            </button>
          );
        })}
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.value}
          role="tabpanel"
          id={`${id}-panel-${tab.value}`}
          aria-labelledby={`${id}-tab-${tab.value}`}
          hidden={tab.value !== selected}
          className="mt-6"
        >
          <p className="max-w-[640px] font-body text-body whitespace-pre-line font-normal leading-text text-text-body">
            {tab.description}
          </p>
          <div className="mt-8">{tab.content}</div>
        </div>
      ))}
    </div>
  );
}
