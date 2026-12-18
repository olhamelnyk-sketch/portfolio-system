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
};

/** Посилання зі стрілкою: «view all projects», «read more»; з `back` стрілка вліво перед текстом. Наведення — accent. */
export function ArrowLink({ children, back, history, className, onClick, ...props }: ArrowLinkProps) {
  const router = useRouter();

  const classes = [
    "inline-flex items-center gap-1 font-body text-button font-bold",
    "leading-text text-text transition-colors hover:text-accent",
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
      {children}
      {!back && <Icon name="arrow-up-right" slide="up-right" />}
    </Link>
  );
}
