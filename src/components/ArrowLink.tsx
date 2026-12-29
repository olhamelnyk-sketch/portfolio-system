"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";
import { cameFromInsideSite } from "@/lib/inAppNavigation";
import { Icon } from "./Icon";

type ArrowLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & {
  children: string;
  /** Стрілка вліво перед текстом: повернення на сторінку вище («back»). */
  back?: boolean;
  /** З `back`: якщо на сторінку прийшли з іншої сторінки сайту, повертає туди (по історії), інакше веде на `href`. */
  history?: boolean;
  /** Лише стрілка: текст лишається для екранних читачів (`sr-only`). */
  iconOnly?: boolean;
};

/** Посилання зі стрілкою: «view all work», «read more»; з `back` стрілка вліво перед текстом. Колір `text` (у «back» — `text-body`), наведення — accent. */
export function ArrowLink({ children, back, history, iconOnly, className, onClick, ...props }: ArrowLinkProps) {
  const router = useRouter();

  const classes = [
    "inline-flex items-center gap-1 font-body text-button font-bold",
    "leading-text transition-colors hover:text-accent active:text-accent",
    // «back» другорядний, тож світліший за решту посилань.
    back ? "text-text-body" : "text-text",
    "group",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      className={classes}
      onClick={(event) => {
        onClick?.(event);
        if (back && history && !event.defaultPrevented && cameFromInsideSite()) {
          event.preventDefault();
          router.back();
        }
      }}
      {...props}
    >
      {back && (
        <Icon name="arrow-left" slide="left" />
      )}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
      {!back && <Icon name="arrow-up-right" slide="up-right" />}
    </Link>
  );
}
