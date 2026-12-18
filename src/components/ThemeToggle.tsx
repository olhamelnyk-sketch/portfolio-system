"use client";

import { Icon } from "./Icon";

/**
 * Перемикач теми: коло 42px (36px на мобільній). Місяць у світлій, сонце в темній.
 * Іконки перемикаються CSS-варіантом `dark:` (від <html data-theme>) з плавним переходом, тому
 * сервер і клієнт рендерять однакову розмітку; кольори сайту переходять плавно (клас `theme-transition`). Вибір зберігається в localStorage["theme"].
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    // Клас на мить вмикає плавний перехід кольорів (див. globals.css); знімаємо, щоб не заважав іншим переходам.
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 500);
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const classes = [
    "inline-flex size-[36px] cursor-pointer items-center justify-center rounded-control",
    "border border-text bg-transparent text-text transition-colors sm:size-[42px]",
    "hover:border-accent hover:bg-accent-tint hover:text-accent active:border-accent active:bg-accent-tint active:text-accent",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" onClick={toggle} className={classes} aria-label="Змінити тему">
      {/* Обидві іконки в одній клітинці: місяць згасає й повертається, сонце проявляється. */}
      <span aria-hidden="true" className="grid *:col-start-1 *:row-start-1 *:transition-[opacity,rotate,scale] *:duration-(--motion-fast-duration) *:ease-(--motion-ease-out) *:motion-reduce:transition-none">
        <Icon name="moon" strokeWidth={1.25} className="dark:-rotate-90 dark:scale-50 dark:opacity-0" />
        <Icon name="sun" strokeWidth={1.25} className="rotate-90 scale-50 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100" />
      </span>
    </button>
  );
}
