"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Пункт меню «contact»: на головній плавно скролить до блоку Contact
 * і тримає хедер видимим на час скролу; на інших сторінках веде на /#contact.
 */
export function ContactNavLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;
    const target = document.getElementById("contact");
    if (!target) return;

    e.preventDefault();
    window.dispatchEvent(new Event("header:keep-visible"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "/#contact");
  }

  return (
    <Link href="/#contact" onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
