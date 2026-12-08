"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Пункт меню, що веде до секції головної (`section` — її id, напр. «about», «contact»):
 * на головній плавно скролить до секції й тримає хедер видимим на час скролу;
 * на інших сторінках веде на /#section.
 */
export function SectionNavLink({
  section,
  className,
  children,
  onClick: onClickProp,
  ...rest
}: {
  section: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick" | "className" | "children">) {
  const pathname = usePathname();

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    onClickProp?.();
    if (pathname !== "/") return;
    const target = document.getElementById(section);
    if (!target) return;

    e.preventDefault();
    window.dispatchEvent(new Event("header:keep-visible"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `/#${section}`);
  }

  return (
    <Link href={`/#${section}`} onClick={onClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
