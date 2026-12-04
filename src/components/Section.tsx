import type { ReactNode } from "react";

type SectionProps = {
  /** Мітка секції (accent, UPPERCASE), напр. «selected work». */
  label: string;
  /** id для якірних посилань з меню. */
  id?: string;
  /** Лінія `line` внизу секції; вимкнути для останньої перед футером. */
  divider?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Секція: мітка + вміст. Вертикальний відступ `--section-pad`,
 * бічне поле `--gutter`, колонка до `--container`, внизу лінія `line`.
 */
export function Section({ label, id, divider = true, className, children }: SectionProps) {
  const labelId = id ? `${id}-label` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={labelId}
      className={[
        "px-gutter py-section",
        divider && "border-b border-line",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-[1200px]">
        <h2
          id={labelId}
          className="font-body text-section font-semibold uppercase leading-[1.2] text-accent"
        >
          {label}
        </h2>
        <div className="mt-32">{children}</div>
      </div>
    </section>
  );
}
