import type { SVGProps } from "react";

const paths = {
  "arrow-right": <path d="M4 10h12m0 0-5-5m5 5-5 5" />,
} as const;

export type IconName = keyof typeof paths;

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  /** Розмір у px; за замовчуванням 20. */
  size?: number;
};

/** Іконки малюються currentColor, тому йдуть за темою й станом елемента. */
export function Icon({ name, size = 20, ...props }: IconProps) {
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
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
