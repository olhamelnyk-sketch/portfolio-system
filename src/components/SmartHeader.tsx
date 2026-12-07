"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Обгортка «розумного» хедера: прилипає до верху, ховається при прокрутці
 * вниз і зʼявляється при прокрутці вгору (на всіх пристроях). Завжди видно
 * на самому верху сторінки й коли фокус усередині хедера.
 */
export function SmartHeader({ className, children }: { className?: string; children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    function update() {
      const y = Math.max(window.scrollY, 0);
      const delta = y - last;
      const height = ref.current?.offsetHeight ?? 72;
      if (y <= height) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      if (Math.abs(delta) > 6 || y <= height) last = y;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={ref}
      onFocus={() => setHidden(false)}
      className={[
        "sticky top-0 z-50 transition-transform duration-300 motion-reduce:transition-none",
        hidden && "-translate-y-full",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </header>
  );
}
