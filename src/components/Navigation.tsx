"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { SectionNavLink } from "./SectionNavLink";

export type NavItem = { label: string; href: string };

/** Пункти меню сайту за замовчуванням (як у Header). */
export const defaultNavItems: NavItem[] = [
  { label: "work", href: "/work" },
  { label: "about", href: "/#about" },
  { label: "contact", href: "/#contact" },
];

type NavigationProps = {
  /** Пункти меню. Адреса виду «/#секція» плавно скролить до секції головної. */
  items?: NavItem[];
  /** `label` активного пункту (отримує `aria-current="page"`); без нього визначається за адресою (напр. «work» на `/work` і в кейсах). */
  active?: string;
  /** Додатковий вміст у згорнутому (бургер) меню під пунктами, напр. перемикач теми. */
  menuExtra?: ReactNode;
  className?: string;
};

const itemBase =
  "block font-body text-button font-normal leading-text transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const itemDefault = "text-text hover:text-accent active:text-accent";
const itemActive = "text-accent underline decoration-1 underline-offset-8";

/**
 * Меню сайту. Від 370px пункти в рядок (проміжок росте з шириною); вужче меню
 * згортається в бургер-кнопку, відкрите меню лежить поверх контенту (position absolute)
 * і закривається клавішею Escape, кліком поза меню або вибором пункту.
 */
export function Navigation({ items = defaultNavItems, active, menuExtra, className }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = usePathname();
  const current =
    active ?? items.find(({ href }) => !href.startsWith("/#") && (pathname === href || pathname?.startsWith(`${href}/`)))?.label;

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointer(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const list = (cls: string, id?: string) => (
    <ul id={id} className={cls}>
      {items.map((item) => {
        const isActive = item.label === current;
        const props = {
          "aria-current": isActive ? ("page" as const) : undefined,
          onClick: () => setOpen(false),
          className: `${itemBase} ${isActive ? itemActive : itemDefault}`,
        };
        return (
          <li key={item.label}>
            {item.href.startsWith("/#") ? (
              <SectionNavLink section={item.href.slice(2)} {...props}>
                {item.label}
              </SectionNavLink>
            ) : (
              <Link href={item.href} {...props}>
                {item.label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav
      ref={rootRef}
      aria-label="Основна навігація"
      className={["relative", className].filter(Boolean).join(" ")}
    >
      {/* Від 370px: пункти в рядок */}
      <div className="hidden min-[370px]:block">
        {list("flex items-center gap-4 min-[381px]:gap-6 min-[641px]:gap-9 lg:gap-10")}
      </div>

      {/* Вужче 370px: бургер, меню поверх контенту */}
      <div className="min-[370px]:hidden">
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 cursor-pointer items-center justify-center bg-transparent text-text transition-colors hover:text-accent active:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {/* Бургер і хрестик в одній клітинці: перетікають з поворотом. */}
          <span aria-hidden="true" className="grid *:col-start-1 *:row-start-1 *:transition-[opacity,rotate] *:duration-(--motion-fast-duration) *:ease-(--motion-ease-out) *:motion-reduce:transition-none">
            <Icon name="menu" className={open ? "rotate-90 opacity-0" : undefined} />
            <Icon name="close" className={open ? undefined : "-rotate-90 opacity-0"} />
          </span>
        </button>
        {/* Панель завжди в розмітці: закрита невидима (visibility), тож не потрапляє у фокус; відкриваючись, виїжджає на 8px вниз і проявляється. */}
        <div
          id={panelId}
          className={[
            "absolute right-0 top-full z-10 mt-2 border border-line bg-header-bg p-4",
            "transition-[opacity,translate,visibility] duration-(--motion-fast-duration) ease-(--motion-ease-out) motion-reduce:transition-none",
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          ].join(" ")}
        >
          {list("flex flex-col gap-4")}
          {menuExtra && <div className="mt-4 border-t border-line pt-4">{menuExtra}</div>}
        </div>
      </div>
    </nav>
  );
}
