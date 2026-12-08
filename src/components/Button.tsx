import Link from "next/link";
import { useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline";

type Common = {
  variant?: Variant;
  /** Нижча кнопка (40px замість 47px), напр. тонкі кнопки. */
  compact?: boolean;
  /** Тонка: рамка 1px і тонкий текст (блок Contact). */
  thin?: boolean;
  /** Кнопка на всю ширину (на телефоні в hero). */
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof Common | "href">;
type AsButton = Common & {
  href?: undefined;
  /** Вимкнена кнопка лишається у фокусі (aria-disabled), клік нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, зв'язане з нею через aria-describedby. */
  disabledReason?: string;
} & Omit<ComponentPropsWithoutRef<"button">, keyof Common | "disabled">;

export type ButtonProps = AsLink | AsButton;

// Заповнена: btn-bg, наведення → accent + on-accent.
// З рамкою: рамка 1.5px text, наведення змінює рамку й текст на accent.
const variants: Record<Variant, string> = {
  primary: "gap-2 bg-btn-bg text-btn-text",
  outline: "gap-[2px] border-[1.5px] border-text bg-transparent text-text transition-colors",
};

// Наведення вимикається разом із кнопкою (aria-disabled).
const hovers: Record<Variant, string> = {
  primary: "hover:bg-accent hover:text-on-accent",
  outline: "hover:border-accent hover:bg-accent-tint hover:text-accent",
};

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-card px-6 min-[861px]:px-8 " +
  "font-body text-button leading-text transition-colors cursor-pointer " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

export function Button(props: ButtonProps) {
  const { variant = "primary", compact, thin, fullWidth, className, children, ...rest } = props;
  const reasonId = useId();
  const isDisabled = props.href === undefined && Boolean(props.disabled);
  const outlineClass = thin ? variants.outline.replace("border-[1.5px]", "border") : variants.outline;
  const classes = [base, thin ? "font-light" : "font-bold", compact ? (variant === "outline" ? "min-h-[40px] py-[4px]" : "min-h-[40px] py-[6px]") : (variant === "outline" ? "min-h-[47px] py-[8px]" : "min-h-[47px] py-[10px]"), variant === "outline" ? outlineClass : variants[variant], !isDisabled && hovers[variant], fullWidth && "w-full", className]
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

  const { type = "button", disabled, disabledReason, onClick, ...button } = rest as Omit<AsButton, keyof Common>;
  return (
    <>
      <button
        type={disabled ? "button" : type}
        className={classes}
        aria-disabled={disabled || undefined}
        aria-describedby={disabled && disabledReason ? reasonId : undefined}
        onClick={disabled ? undefined : onClick}
        {...button}
      >
        {children}
      </button>
      {disabled && disabledReason && (
        <p id={reasonId} className="mt-2 font-body text-small leading-loose text-text-body">
          {disabledReason}
        </p>
      )}
    </>
  );
}
