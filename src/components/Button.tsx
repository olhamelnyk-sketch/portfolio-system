import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline";

type Common = {
  variant?: Variant;
  /** Кнопка на всю ширину (на телефоні в hero). */
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof Common | "href">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, keyof Common>;

export type ButtonProps = AsLink | AsButton;

// Заповнена: btn-bg, наведення → accent + on-accent.
// З рамкою: рамка 1px text, наведення змінює рамку й текст на accent.
const variants: Record<Variant, string> = {
  primary:
    "border border-btn-bg bg-btn-bg text-btn-text hover:border-accent hover:bg-accent hover:text-on-accent",
  outline:
    "border border-text bg-transparent text-text hover:border-accent hover:text-accent",
};

const base =
  "inline-flex min-h-[47px] items-center justify-center gap-8 rounded-card px-24 py-[10px] " +
  "font-body text-button font-semibold leading-[1.4] transition-colors cursor-pointer " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export function Button(props: ButtonProps) {
  const { variant = "primary", fullWidth, className, children, ...rest } = props;
  const classes = [base, variants[variant], fullWidth && "w-full", className]
    .filter(Boolean)
    .join(" ");

  if (props.href !== undefined) {
    const { href, ...anchor } = rest as Omit<AsLink, keyof Common>;
    return (
      <Link href={href} className={classes} {...anchor}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...button } = rest as Omit<AsButton, keyof Common>;
  return (
    <button type={type} className={classes} {...button}>
      {children}
    </button>
  );
}
