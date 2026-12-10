"use client";

import { Icon } from "./Icon";

/**
 * Перемикач теми: коло 42px (36px на мобільній). Місяць у світлій, сонце в темній.
 * Іконки перемикаються CSS-варіантом `dark:` (від <html data-theme>), тому
 * сервер і клієнт рендерять однакову розмітку. Вибір зберігається в localStorage["theme"].
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const classes = [
    "inline-flex size-[36px] cursor-pointer items-center justify-center rounded-control",
    "border border-text bg-transparent text-text transition-colors sm:size-[42px]",
    "hover:border-accent hover:bg-accent-tint hover:text-accent",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" onClick={toggle} className={classes} aria-label="Змінити тему">
      <Icon name="moon" strokeWidth={1.25} className="dark:hidden" />
      <Icon name="sun" strokeWidth={1.25} className="hidden dark:block" />
    </button>
  );
}
