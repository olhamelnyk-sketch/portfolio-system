"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { smoothScrollTo } from "@/lib/smoothScroll";

/**
 * Логотип-посилання на головну. На головній клік плавно скролить нагору
 * (і прибирає #секцію з адреси), на інших сторінках веде на «/».
 */
export function LogoLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;
    e.preventDefault();
    smoothScrollTo(0);
    history.replaceState(null, "", "/");
  }

  return (
    <Link href="/" onClick={onClick} aria-label="olha melnyk — на головну" className={className}>
      {children}
    </Link>
  );
}
