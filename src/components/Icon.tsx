import type { SVGProps } from "react";

const paths = {
  moon: <path d="M16.5 11.5A6.5 6.5 0 0 1 8.5 3.5a6.5 6.5 0 1 0 8 8Z" />,
  sun: (
    <>
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.3 4.3l1.1 1.1M14.6 14.6l1.1 1.1M4.3 15.7l1.1-1.1M14.6 5.4l1.1-1.1" />
    </>
  ),
  download: <path d="M10 3v10m0 0-4-4m4 4 4-4M4 16.5h12" />,
  copy: (
    <>
      <rect x="7" y="3" width="10" height="10" rx="1.5" />
      <path d="M13 13v2.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 15.5v-7A1.5 1.5 0 0 1 4.5 7H7" />
    </>
  ),
  check: <path d="M4 10.5l4 4 8-9" />,
  menu: <path d="M3 5.5h14M3 10h14M3 14.5h14" />,
  close: <path d="M5 5l10 10M15 5 5 15" />,
  error: (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6v4.5M10 13.5h.01" />
    </>
  ),
  "arrow-up-right": <path d="M5 15 15 5m0 0H7.5M15 5v7.5" />,
  "arrow-right": <path d="M3.5 10h13m0 0-5-5m5 5-5 5" />,
  "arrow-left": <path d="M16.5 10h-13m0 0 5-5m-5 5 5 5" />,
} as const;

export type IconName = keyof typeof paths;

/** Куди зсувається стрілка, коли наводять на батька з класом `group` (або фокусують його). */
const slides = {
  left: "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:-translate-x-1.5 group-focus-visible:-translate-x-1.5 group-active:-translate-x-1.5",
  right:
    "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 group-active:translate-x-1.5",
  "up-right":
    "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-focus-visible:-translate-y-1 group-focus-visible:translate-x-1 group-active:-translate-y-1 group-active:translate-x-1",
} as const;

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  /** Розмір у px; за замовчуванням 20. */
  size?: number;
  /** Зсув при наведенні на батька з `group`: `left`, `right` або `up-right` (у бік стрілки). */
  slide?: keyof typeof slides;
};

/** Іконки малюються currentColor, тому йдуть за темою й станом елемента. */
export function Icon({ name, size = 20, slide, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={[slide && slides[slide], className].filter(Boolean).join(" ") || undefined}
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
