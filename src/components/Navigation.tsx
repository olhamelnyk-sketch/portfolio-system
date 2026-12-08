import Link from "next/link";

export type NavItem = { label: string; href: string };

/** Пункти меню сайту за замовчуванням (як у Header). */
export const defaultNavItems: NavItem[] = [
  { label: "work", href: "/work" },
  { label: "about", href: "/#about" },
  { label: "contact", href: "/#contact" },
];

type NavigationProps = {
  /** Пункти меню. */
  items?: NavItem[];
  /** `label` активного пункту (отримує `aria-current="page"`). */
  active?: string;
  className?: string;
};

const itemBase =
  "block font-body text-button font-normal leading-text transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const itemDefault = "text-text hover:text-accent";
const itemActive = "text-accent underline decoration-1 underline-offset-8";

/** Меню сайту: пункти в рядок на всіх екранах (проміжок росте з шириною). */
export function Navigation({ items = defaultNavItems, active, className }: NavigationProps) {
  return (
    <nav aria-label="Основна навігація" className={className}>
      <ul className="flex items-center gap-4 min-[381px]:gap-6 min-[641px]:gap-8">
        {items.map((item) => {
          const isActive = item.label === active;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`${itemBase} ${isActive ? itemActive : itemDefault}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
