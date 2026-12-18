"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTrackNavigation } from "@/lib/inAppNavigation";

/**
 * Обгортка «розумного» хедера: прилипає до верху, ховається при прокрутці
 * вниз і зʼявляється при прокрутці вгору (на всіх пристроях). Завжди видно
 * на самому верху сторінки й коли фокус усередині хедера.
 */
export function SmartHeader({ className, children }: { className?: string; children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  useTrackNavigation();
  const ref = useRef<HTMLElement>(null);

  // iOS Safari вмикає :active (стан натискання) лише коли на сторінці є слухач touchstart.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    let locked = false;
    let unlockTimer: ReturnType<typeof setTimeout> | undefined;

    // Скрол по кліку на «contact»: хедер лишається видимим, поки скрол не закінчиться.
    function unlock() {
      clearTimeout(unlockTimer);
      locked = false;
      last = window.scrollY;
    }
    function onScrollEnd() {
      if (locked) unlock(); // scrollend без блокування ігноруємо, щоб не скидати відлік напрямку
    }
    function keepVisible() {
      locked = true;
      setHidden(false);
      clearTimeout(unlockTimer);
      unlockTimer = setTimeout(unlock, 2000); // запасний варіант, якщо немає події scrollend
    }

    function update() {
      if (locked) {
        ticking = false;
        return;
      }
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
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("header:keep-visible", keepVisible);
    return () => {
      clearTimeout(unlockTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("header:keep-visible", keepVisible);
    };
  }, []);

  return (
    <header
      ref={ref}
      onFocus={() => setHidden(false)}
      style={{ viewTransitionName: "site-header" }} // хедер не їде під час переходу між сторінками (globals.css)
      className={[
        "sticky top-0 z-50 transition-transform duration-300 motion-reduce:transition-none",
        hidden && "-translate-y-full shadow-none!", // тінь не визирає зверху, коли хедер сховано
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </header>
  );
}
