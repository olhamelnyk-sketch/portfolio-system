"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Скільки переходів між сторінками сайту вже було в цій вкладці. Скидається при повному завантаженні.
let navigations = 0;

/** Рахує переходи між сторінками; викликається один раз у частині, що не перемонтовується (хедер). */
export function useTrackNavigation() {
  const pathname = usePathname();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    if (previous.current !== null && previous.current !== pathname) navigations += 1;
    previous.current = pathname;
  }, [pathname]);
}

/** Чи прийшли на цю сторінку з іншої сторінки сайту (тоді «back» можна виконати по історії). */
export function cameFromInsideSite() {
  return navigations > 0;
}
