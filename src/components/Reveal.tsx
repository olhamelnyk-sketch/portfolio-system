"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  /** Крок черги: 0 — без затримки, 1 — на `--motion-stagger` пізніше тощо. Для сусідніх блоків, що з'являються разом. */
  step?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Поява блока при скролі: тане з прозорості й виїжджає на `--motion-reveal-distance` знизу один раз,
 * коли блок заходить в екран. Стилі `.reveal` у `globals.css`; без JS і при prefers-reduced-motion вміст видно одразу.
 */
export function Reveal({ step = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed}
      className={["reveal", className].filter(Boolean).join(" ")}
      style={step ? ({ "--reveal-delay": `calc(var(--motion-stagger) * ${step})` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Те саме для кожного блока тексту: абзаци, заголовки й картинки тексту кейсу з'являються по одному, коли доходять до екрана.
 * Блоки приходять з Markdoc (усі всередині одного `<article>`), тому `data-revealed` ставимо напряму в DOM; стилі `.reveal-group > *` у `globals.css`.
 */
export function RevealGroup({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "true";
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    // Markdoc кладе весь текст в один <article>, тож блоки — його нащадки.
    for (const child of Array.from(root.querySelectorAll(":scope > article > *"))) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={["reveal-group", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
