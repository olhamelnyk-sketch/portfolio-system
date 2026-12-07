import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { Icon } from "./Icon";

type ArrowLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & {
  children: string;
};

/** Посилання зі стрілкою: «see all», «read more». Наведення — accent. */
export function ArrowLink({ children, className, ...props }: ArrowLinkProps) {
  const classes = [
    "inline-flex items-center gap-[4px] font-body text-button font-bold",
    "leading-[1.4] text-text transition-colors hover:text-accent",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link className={classes} {...props}>
      {children}
      <Icon name="arrow-up-right" strokeWidth={2} />
    </Link>
  );
}
