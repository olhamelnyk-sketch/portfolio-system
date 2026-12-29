import type { ReactNode } from "react";

/**
 * Логотип-посилання на головну. Звичайний `<a>`, а не `Link`: клік на будь-якій сторінці
 * завантажує «/» заново (з верху сторінки, без #секції в адресі).
 */
export function LogoLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- тут потрібне саме повне завантаження
    <a href="/" aria-label="olha melnyk — на головну" className={className}>
      {children}
    </a>
  );
}
