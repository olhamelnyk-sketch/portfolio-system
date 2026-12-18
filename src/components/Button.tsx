"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { scrollToSectionOnClick } from "@/lib/smoothScroll";

type Variant = "primary" | "outline" | "tertiary";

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

type AsLink = Common & {
  href: string;
  /** id секції головної: на головній кнопка плавно скролить до неї (як пункти меню); `href` тоді «/#id». */
  section?: string;
} & Omit<ComponentPropsWithoutRef<"a">, keyof Common | "href">;
type AsButton = Common & {
  href?: undefined;
  /** Вимкнена кнопка лишається у фокусі (aria-disabled), клік нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, зв'язане з нею через aria-describedby. */
  disabledReason?: string;
} & Omit<ComponentPropsWithoutRef<"button">, keyof Common | "disabled">;

export type ButtonProps = AsLink | AsButton;

// Заповнена: btn-bg, наведення → btn-hover-bg + btn-hover-text (світла тема: accent, темна: трохи темніший accent #de623a, текст не міняється). Третинна: текст з підкресленням, наведення → accent.
// З рамкою: рамка 1.5px text, наведення змінює рамку й текст на accent.
const variants: Record<Variant, string> = {
  primary: "gap-2 bg-btn-bg text-btn-text",
  outline: "gap-0.5 border-[1.5px] border-text bg-transparent text-text transition-colors",
  // Третинна: як ArrowLink («view all work»), лише стрілку (за потреби) додають у children: текст Jura 700, без рамки, фону, відступів і мінімальної висоти.
  tertiary: "gap-1 bg-transparent text-text",
};

// Наведення (комп'ютер) і натискання (скрізь, зокрема на телефоні й планшеті) мають однакові кольори; вимикаються разом із кнопкою (aria-disabled).
const hovers: Record<Variant, string> = {
  primary: "hover:bg-btn-hover-bg hover:text-btn-hover-text active:bg-btn-hover-bg active:text-btn-hover-text",
  outline: "hover:border-accent hover:bg-accent-tint hover:text-accent active:border-accent active:bg-accent-tint active:text-accent",
  tertiary: "hover:text-accent active:text-accent",
};

const base =
  "group inline-flex items-center justify-center whitespace-nowrap rounded-card px-6 min-[861px]:px-8 " +
  "font-body text-button leading-text transition-colors cursor-pointer " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

export function Button(props: ButtonProps) {
  const { variant = "primary", compact, thin, fullWidth, className, children, ...rest } = props;
  const reasonId = useId();
  const pathname = usePathname();
  const isDisabled = props.href === undefined && Boolean(props.disabled);
  const outlineClass = thin ? variants.outline.replace("border-[1.5px]", "border") : variants.outline;
  const baseClass = variant === "tertiary" ? base.replace(" px-6 min-[861px]:px-8", "") : base;
  const classes = [baseClass, thin ? "font-light" : "font-bold", variant === "tertiary" ? "" : compact ? (variant === "outline" ? "min-h-[40px] py-1" : "min-h-[40px] py-1.5") : (variant === "outline" ? "min-h-[47px] py-2" : "min-h-[47px] py-2.5"), variant === "outline" ? outlineClass : variants[variant], !isDisabled && hovers[variant], fullWidth && "w-full", className]
    .filter(Boolean)
    .join(" ");

  if (props.href !== undefined) {
    const { href, section, onClick, ...anchor } = rest as Omit<AsLink, keyof Common>;
    return (
      <Link
        href={href}
        className={classes}
        onClick={(event) => {
          onClick?.(event);
          if (section && !event.defaultPrevented) scrollToSectionOnClick(event, section, pathname);
        }}
        {...anchor}
      >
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
