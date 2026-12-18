import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { Icon } from "./Icon";

type ArrowLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & {
  children: string;
  /** Стрілка вліво перед текстом: повернення на сторінку вище («back»). */
  back?: boolean;
};

/** Посилання зі стрілкою: «view all projects», «read more»; з `back` стрілка вліво перед текстом. Наведення — accent. */
export function ArrowLink({ children, back, className, ...props }: ArrowLinkProps) {
  const classes = [
    "inline-flex items-center gap-1 font-body text-button font-bold",
    "leading-text text-text transition-colors hover:text-accent",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link className={classes} {...props}>
      {back && <Icon name="arrow-left" />}
      {children}
      {!back && <Icon name="arrow-up-right" />}
    </Link>
  );
}
