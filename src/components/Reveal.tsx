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
